import { withRequestLocale } from "@/lib/server/requestLocale";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { isDatabaseConnectionError } from "@/lib/server/databaseConnection";
import { getPrisma, isPrismaPoolError, withPrisma } from "@/lib/server/prisma";

const DB_CHECK_TIMEOUT_MS = 4_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Database health check timed out"));
    }, ms);

    void promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error: unknown) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

export const GET = withRequestLocale(async () => {
  try {
    const db = await withTimeout(
      withPrisma(async () => {
        const rows = await getPrisma().$queryRaw<
          Array<{ ok: number | bigint }>
        >`
          SELECT 1 AS ok
        `;
        return Number(rows[0]?.ok) === 1;
      }),
      DB_CHECK_TIMEOUT_MS,
    );

    return jsonSuccess({ status: "ok", db });
  } catch (error) {
    if (isDatabaseConnectionError(error) || isPrismaPoolError(error)) {
      return jsonSuccess({ status: "ok", db: false });
    }
    return handleRouteError(error);
  }
});
