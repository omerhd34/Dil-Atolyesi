export type ApiSuccess<T> = {
  success: true;
  data: T;
  error: null;
};

export type ApiFailure = {
  success: false;
  data: null;
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

const DEFAULT_API_BASE = "/api/v1";

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

  if (typeof window === "undefined") {
    return configured ?? DEFAULT_API_BASE;
  }

  if (!configured || configured.startsWith("/")) {
    return configured ?? DEFAULT_API_BASE;
  }

  try {
    const configuredUrl = new URL(configured);
    if (configuredUrl.origin === window.location.origin) {
      const path = configuredUrl.pathname.replace(/\/$/, "");
      return path || DEFAULT_API_BASE;
    }
  } catch {
    // geçersiz URL
  }

  return DEFAULT_API_BASE;
}
