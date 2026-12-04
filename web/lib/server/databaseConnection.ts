import { AppError } from "@/lib/server/AppError";
import { getServerEnv } from "@/lib/server/env";
import { serverT } from "@/lib/server/serverMessages";

export type ResolvedDatabaseConnection = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
};

export function parseMysqlDatabaseUrl(
  databaseUrl: string,
): ResolvedDatabaseConnection | null {
  try {
    const parsed = new URL(databaseUrl);
    if (parsed.protocol !== "mysql:") {
      return null;
    }

    const database = parsed.pathname.replace(/^\//, "");
    if (!database || !parsed.hostname) {
      return null;
    }

    return {
      host: parsed.hostname,
      port: parsed.port ? Number(parsed.port) : 3306,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database,
    };
  } catch {
    return null;
  }
}

export function resolveDatabaseConnection(): ResolvedDatabaseConnection {
  const env = getServerEnv();
  const fromUrl = parseMysqlDatabaseUrl(env.DATABASE_URL);

  const connection: ResolvedDatabaseConnection = {
    host: fromUrl?.host ?? env.DATABASE_HOST,
    port: fromUrl?.port ?? env.DATABASE_PORT,
    user: fromUrl?.user ?? env.DATABASE_USER,
    password: fromUrl?.password ?? env.DATABASE_PASSWORD,
    database: fromUrl?.database ?? env.DATABASE_NAME,
  };

  const host = connection.host.toLowerCase();
  const isLocalHost =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "0.0.0.0";

  if (process.env.NODE_ENV === "production" && isLocalHost) {
    throw new AppError(
      serverT("common.databaseHostUnreachable"),
      503,
      "DATABASE_UNAVAILABLE",
    );
  }

  return connection;
}

export function shouldUseDatabaseSsl(
  connection: ResolvedDatabaseConnection,
): boolean {
  if (process.env.DATABASE_SSL === "true") {
    return true;
  }
  if (process.env.DATABASE_SSL === "false") {
    return false;
  }

  const host = connection.host.toLowerCase();
  if (host.includes("tidbcloud.com")) {
    return true;
  }

  const url = process.env.DATABASE_URL?.toLowerCase() ?? "";
  if (
    url.includes("sslaccept=strict") ||
    url.includes("ssl=true") ||
    url.includes("sslmode=require")
  ) {
    return true;
  }

  return false;
}

export function resolveDatabaseHost(host: string): string {
  const remoteOverride = process.env.DATABASE_REMOTE_HOST?.trim();
  if (remoteOverride) {
    return remoteOverride;
  }

  if (host === "localhost" || host === "::1") {
    return "127.0.0.1";
  }

  return host;
}

function collectErrorText(error: unknown): string {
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

  return parts.join(" | ").toLowerCase();
}

export function isDatabaseConnectionError(error: unknown): boolean {
  if (error instanceof AppError && error.code === "DATABASE_UNAVAILABLE") {
    return true;
  }

  const text = collectErrorText(error);
  if (!text) {
    return false;
  }

  return (
    text.includes("econnrefused") ||
    text.includes("etimedout") ||
    text.includes("enotfound") ||
    text.includes("ehostunreach") ||
    text.includes("pool timeout") ||
    text.includes("pool failed to retrieve a connection") ||
    text.includes("connect timeout") ||
    text.includes("got packets out of order") ||
    text.includes("access denied for user") ||
    text.includes("database health check timed out") ||
    text.includes("p1001") ||
    text.includes("can't reach database server")
  );
}
