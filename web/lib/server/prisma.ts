import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";
import mariadb, { type Pool } from "mariadb";
import {
  isDatabaseConnectionError,
  resolveDatabaseConnection,
  resolveDatabaseHost,
} from "@/lib/server/databaseConnection";

const isProduction = process.env.NODE_ENV === "production";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  mariadbPool?: Pool;
  prismaResetting?: Promise<void>;
  prismaSchemaFingerprint?: string;
};

function devPrismaSchemaFingerprint(): string | null {
  if (isProduction) {
    return null;
  }

  const schemaPath = join(process.cwd(), "prisma", "schema.prisma");
  try {
    const generatedDir = join(
      process.cwd(),
      "node_modules",
      ".prisma",
      "client",
    );
    const schemaMtime = statSync(schemaPath).mtimeMs;
    const generatedMtime = statSync(join(generatedDir, "index.js")).mtimeMs;
    const schemaBytes = readFileSync(schemaPath);
    return `${schemaMtime}:${generatedMtime}:${schemaBytes.length}`;
  } catch {
    return null;
  }
}

function invalidatePrismaClientIfSchemaChanged(): void {
  const fingerprint = devPrismaSchemaFingerprint();
  if (fingerprint === null) {
    return;
  }

  if (
    globalForPrisma.prisma &&
    globalForPrisma.prismaSchemaFingerprint !== fingerprint
  ) {
    void globalForPrisma.prisma.$disconnect();
    globalForPrisma.prisma = undefined;
  }

  globalForPrisma.prismaSchemaFingerprint = fingerprint;
}

function createPool(): Pool {
  const connection = resolveDatabaseConnection();
  const useSsl = process.env.DATABASE_SSL === "true";

  return mariadb.createPool({
    host: resolveDatabaseHost(connection.host),
    port: connection.port,
    user: connection.user,
    password: connection.password,
    database: connection.database,
    connectionLimit: isProduction ? 1 : 10,
    connectTimeout: 3_000,
    acquireTimeout: 3_000,
    idleTimeout: isProduction ? 10_000 : 30_000,
    resetAfterUse: true,
    allowPublicKeyRetrieval: true,
    ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
  });
}

function createPrismaClient(pool: Pool): PrismaClient {
  return new PrismaClient({
    adapter: new PrismaMariaDb(pool, {
      disposeExternalPool: false,
    }),
  });
}

function ensurePrismaClient(): PrismaClient {
  invalidatePrismaClientIfSchemaChanged();

  if (!globalForPrisma.mariadbPool) {
    globalForPrisma.mariadbPool = createPool();
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient(globalForPrisma.mariadbPool);
  }

  return globalForPrisma.prisma;
}

export function getPrisma(): PrismaClient {
  return ensurePrismaClient();
}

function formatErrorCause(error: unknown): string {
  const parts: string[] = [];
  let current: unknown = error;

  for (let depth = 0; depth < 5 && current; depth += 1) {
    if (current instanceof Error) {
      parts.push(current.message);
      current = current.cause;
      continue;
    }

    if (
      typeof current === "object" &&
      current !== null &&
      "message" in current
    ) {
      parts.push(String((current as { message: unknown }).message));
    }

    break;
  }

  return parts.filter(Boolean).join(" | ");
}

export function isPrismaPoolError(error: unknown): boolean {
  if (isDatabaseConnectionError(error)) {
    return true;
  }

  const text = formatErrorCause(error).toLowerCase();

  if (!text) {
    return false;
  }

  return (
    text.includes("pool failed to retrieve a connection") ||
    text.includes("pool timeout") ||
    text.includes("closed the pool") ||
    text.includes("pool is closed") ||
    text.includes("p2039")
  );
}

export async function resetPrisma(): Promise<void> {
  if (globalForPrisma.prismaResetting) {
    await globalForPrisma.prismaResetting;
    return;
  }

  globalForPrisma.prismaResetting = (async () => {
    const client = globalForPrisma.prisma;
    const pool = globalForPrisma.mariadbPool;
    globalForPrisma.prisma = undefined;
    globalForPrisma.mariadbPool = undefined;

    try {
      await client?.$disconnect();
    } catch {}

    try {
      await pool?.end();
    } catch {}
  })();

  try {
    await globalForPrisma.prismaResetting;
  } finally {
    globalForPrisma.prismaResetting = undefined;
  }
}

export async function withPrisma<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (!isPrismaPoolError(error)) {
      throw error;
    }

    console.error(
      "MariaDB pool error, recreating Prisma client:",
      formatErrorCause(error),
    );
    await resetPrisma();
    return operation();
  }
}
