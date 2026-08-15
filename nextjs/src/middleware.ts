import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Temporary UI-only bypass: allow all routes so the dashboard can be opened
  // without requiring Laravel session cookies. The original auth logic is kept
  // below for reference and can be restored later.
  return NextResponse.next();

  // const sessionCookie = request.cookies.get("laravel_session");
  // const url = request.url;

  // if (sessionCookie && request.nextUrl.pathname === "/") {
  //   return NextResponse.redirect(new URL("/dashboard", request.url));
  // }

  // if (!sessionCookie && request.nextUrl.pathname.startsWith("/dashboard")) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }

  // return NextResponse.next();
}

// Keep middleware active for these routes but disable the auth checks.
export const config = {
  matcher: ["/", "/dashboard/:path*"],
};