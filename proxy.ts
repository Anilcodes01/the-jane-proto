import { NextResponse, type NextRequest } from "next/server";

/** Fail closed until verified purchase entitlements are connected. Never trust a client flag. */
export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/lessons\/(\d+)(?:\/|$)/);
  if (match && Number(match[1]) > 4) {
    return NextResponse.redirect(new URL("/unlock", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/lessons/:path*" };
