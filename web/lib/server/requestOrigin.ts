import { getServerEnv } from "@/lib/server/env";

export function getPublicOrigin(request: Request): string {
  const headers = request.headers;
  const forwardedProto = headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const forwardedHost = headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost ?? headers.get("host");
  const requestUrl = new URL(request.url);

  const protocol =
    forwardedProto ??
    (requestUrl.protocol.endsWith(":")
      ? requestUrl.protocol
      : `${requestUrl.protocol}:`
    ).replace(":", "");

  if (host && protocol) {
    return `${protocol}://${host}`;
  }

  return getServerEnv().APP_URL.replace(/\/$/, "");
}

export function isSecureRequest(request: Request): boolean {
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (forwardedProto) {
    return forwardedProto === "https";
  }
  return new URL(request.url).protocol === "https:";
}
