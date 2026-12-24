import type { ApiResponse } from "@/lib/api";
import { getApiBaseUrl } from "@/lib/api";
import { documentLocaleHeaders } from "@/lib/i18n/appLocale";

export class ApiClientError extends Error {
  readonly code?: string;
  readonly details?: unknown;
  readonly status: number;

  constructor(
    message: string,
    options?: { code?: string; details?: unknown; status?: number },
  ) {
    super(message);
    this.name = "ApiClientError";
    this.code = options?.code;
    this.details = options?.details;
    this.status = options?.status ?? 0;
  }
}

export function getApiErrorCode(error: unknown): string | null {
  if (error instanceof ApiClientError && error.code) {
    return error.code;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "data" in error &&
    typeof (error as { data?: { error?: { code?: string } } }).data?.error
      ?.code === "string"
  ) {
    return (error as { data: { error: { code: string } } }).data.error.code;
  }

  return null;
}

type ApiRequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  accessToken?: string | null;
  retried?: boolean;
};

type TokenRefresher = () => Promise<string | null>;

let tokenRefresher: TokenRefresher | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function setAccessTokenRefresher(refresher: TokenRefresher) {
  tokenRefresher = refresher;
}

function refreshAccessToken(): Promise<string | null> {
  if (!tokenRefresher) {
    return Promise.resolve(null);
  }
  if (!refreshInFlight) {
    refreshInFlight = tokenRefresher().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { method = "GET", body, accessToken, retried = false } = options;
  const headers = new Headers(documentLocaleHeaders());

  if (body !== undefined) {
    headers.set("content-type", "application/json");
  }

  if (accessToken) {
    headers.set("authorization", `Bearer ${accessToken}`);
  }

  const base = getApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${normalizedPath}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      credentials: "include",
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiClientError("Network request failed", {
      code: "NETWORK_ERROR",
      status: 0,
    });
  }

  const raw = await response.text();
  if (!raw.trim()) {
    throw new ApiClientError("Empty API response", {
      code: response.status >= 500 ? "INTERNAL_ERROR" : "NETWORK_ERROR",
      status: response.status,
    });
  }

  let payload: ApiResponse<T> | null = null;
  try {
    payload = JSON.parse(raw) as ApiResponse<T>;
  } catch {
    throw new ApiClientError("Invalid JSON response", {
      code: response.status >= 500 ? "INTERNAL_ERROR" : "NETWORK_ERROR",
      status: response.status,
    });
  }

  if (!payload.success) {
    const unauthorized =
      response.status === 401 && payload.error.code === "UNAUTHORIZED";
    if (unauthorized && accessToken && !retried) {
      const nextToken = await refreshAccessToken();
      if (nextToken) {
        return apiRequest<T>(path, {
          ...options,
          accessToken: nextToken,
          retried: true,
        });
      }
    }

    throw new ApiClientError(payload.error.message, {
      code: payload.error.code,
      details: payload.error.details,
      status: response.status,
    });
  }

  return payload.data;
}
