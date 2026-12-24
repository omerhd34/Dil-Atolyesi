import "server-only";
import { NextResponse } from "next/server";
import { handleRouteError, jsonSuccess } from "@/lib/server/apiResponse";
import { getAccessTokenPayload } from "@/lib/server/auth/request";
import { resolveRequestLocale, runWithLocale } from "@/lib/server/requestLocale";

export const fail = (error: string, status = 400) =>
  NextResponse.json({ success: false, data: null, error }, { status });

export async function withUser(
  request: Request,
  fn: (userId: string) => Promise<unknown>,
) {
  return runWithLocale(resolveRequestLocale(request), async () => {
    try {
      const payload = getAccessTokenPayload(request);
      return jsonSuccess(await fn(payload.sub));
    } catch (error) {
      return handleRouteError(error);
    }
  });
}
