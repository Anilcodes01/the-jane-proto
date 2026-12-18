import { NextResponse, type NextRequest } from "next/server";

/** Built paid lessons show their own demo gate. Redirect unbuilt lessons. */
export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/lessons\/(\d+)(?:\/|$)/);
  if (match && Number(match[1]) > 31) {
    return NextResponse.redirect(new URL("/unlock", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/lessons/:path*" };
