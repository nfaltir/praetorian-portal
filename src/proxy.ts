import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/*
  Convenience only: sends visitors with no session cookie to /login before
  rendering. It does NOT validate the cookie. Real checks happen in
  src/lib/session.ts on every page and action.
*/

const PUBLIC_PATHS = ["/login", "/setup", "/welcome"];

/* Crawler files: exact matches only, so no other path can ride on this exception */
const CRAWLER_FILES = new Set(["/robots.txt", "/sitemap.xml"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (CRAWLER_FILES.has(pathname) || PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }
  if (!getSessionCookie(request, { cookiePrefix: "portal" })) {
    // The home address shows the public landing page; deeper links go to sign-in
    return NextResponse.redirect(new URL(pathname === "/" ? "/welcome" : "/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Everything except auth API, Next internals and static files
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|avif|ico|woff2)$).*)"],
};
