import { withRequestLocale } from "@/lib/server/requestLocale";
import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/server/apiResponse";
import { getUserAvatarBinary } from "@/lib/server/auth/avatar";
import { getAccessTokenPayload } from "@/lib/server/auth/request";

type RouteContext = {
  params: Promise<{ userId: string }>;
};

export const GET = withRequestLocale(async (request: Request, context: RouteContext) => {
  try {
    getAccessTokenPayload(request);
    const { userId } = await context.params;
    const avatar = await getUserAvatarBinary(userId);

    return new NextResponse(new Uint8Array(avatar.data), {
      status: 200,
      headers: {
        "Content-Type": avatar.mimeType,
        "Cache-Control": "private, max-age=3600",
        "Last-Modified": avatar.updatedAt.toUTCString(),
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
});
