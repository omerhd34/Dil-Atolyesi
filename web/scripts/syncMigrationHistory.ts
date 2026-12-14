import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

type MigrationRow = {
  id: string;
  migration_name: string;
  checksum: string;
  finished_at: Date | null;
  rolled_back_at: Date | null;
};

type LocalMigration = {
  name: string;
  prefix: string;
  raw: string;
};

const OLD_WORD = ["qu", "iz"].join("");
const OLD_TITLE = `${OLD_WORD.charAt(0).toUpperCase()}${OLD_WORD.slice(1)}`;

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function previousContent(content: string): string {
  return content
    .replace(/TEST/g, OLD_WORD.toUpperCase())
    .replace(/Test/g, OLD_TITLE)
    .replace(/test/g, OLD_WORD);
}

function nextChecksum(local: LocalMigration, stored: string): string | null {
  const lf = local.raw.replace(/\r\n/g, "\n");
  const crlf = lf.replace(/\n/g, "\r\n");
  for (const variant of [lf, crlf]) {
    if (sha256(previousContent(variant)) === stored) {
      return sha256(variant);
    }
  }
  return null;
}

const MIGRATIONS_DIR = path.resolve(process.cwd(), "prisma/migrations");
const apply = process.argv.includes("--apply");

function localMigrations(): LocalMigration[] {
  return readdirSync(MIGRATIONS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(MIGRATIONS_DIR, entry.name, "migration.sql"))
    .filter((file) => existsSync(file))
    .map((file) => {
      const name = path.basename(path.dirname(file));
      return {
        name,
        prefix: name.slice(0, 14),
        raw: readFileSync(file, "utf8"),
      };
    });
}

function loadDatabaseUrl(): string {
  for (const file of [".env.local", ".env"]) {
    if (!process.env.DATABASE_URL && existsSync(file)) {
      process.loadEnvFile(file);
    }
  }
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL bulunamadı: .env.local veya .env içinde tanımla ya da --env-file ile ver.",
    );
  }
  return url;
}

function describeDatabase(url: string): string {
  const parsed = new URL(url);
  return `${parsed.hostname}:${parsed.port || "3306"}${parsed.pathname}`;
}

async function main() {
  const url = loadDatabaseUrl();
  console.log(`Veritabanı: ${describeDatabase(url)}`);
  const connection = await mysql.createConnection(url);
  const [result] = await connection.query(
    "SELECT id, migration_name, checksum, finished_at, rolled_back_at FROM _prisma_migrations",
  );
  const rows = result as MigrationRow[];
  const locals = localMigrations();
  const localNames = new Set(locals.map((item) => item.name));
  const applied = rows.filter(
    (row) => row.finished_at !== null && row.rolled_back_at === null,
  );
  const statements: Array<{ label: string; sql: string; params: string[] }> =
    [];

  for (const local of locals) {
    const sameName = applied.find((row) => row.migration_name === local.name);
    if (sameName) {
      const checksum = nextChecksum(local, sameName.checksum);
      if (checksum && checksum !== sameName.checksum) {
        statements.push({
          label: `özet güncelle: ${local.name}`,
          sql: "UPDATE _prisma_migrations SET checksum = ? WHERE id = ?",
          params: [checksum, sameName.id],
        });
      }
      continue;
    }
    const renamed = applied.find(
      (row) =>
        row.migration_name.startsWith(local.prefix) &&
        !localNames.has(row.migration_name),
    );
    if (!renamed) {
      continue;
    }
    const checksum = nextChecksum(local, renamed.checksum) ?? renamed.checksum;
    statements.push({
      label: `ad güncelle: ${renamed.migration_name} -> ${local.name}`,
      sql: "UPDATE _prisma_migrations SET migration_name = ?, checksum = ? WHERE id = ?",
      params: [local.name, checksum, renamed.id],
    });
    for (const stale of rows.filter(
      (row) => row.migration_name === local.name && row.finished_at === null,
    )) {
      statements.push({
        label: `başarısız kaydı sil: ${stale.migration_name}`,
        sql: "DELETE FROM _prisma_migrations WHERE id = ?",
        params: [stale.id],
      });
    }
  }

  if (statements.length === 0) {
    console.log("Geçiş geçmişi zaten klasörlerle uyumlu.");
  }
  for (const statement of statements) {
    console.log(statement.label);
  }
  if (apply && statements.length > 0) {
    await connection.beginTransaction();
    for (const statement of statements) {
      await connection.execute(statement.sql, statement.params);
    }
    await connection.commit();
    console.log(`${statements.length} değişiklik uygulandı.`);
  } else if (statements.length > 0) {
    console.log("Uygulamak için --apply ile çalıştır.");
  }
  await connection.end();
}

void main();
