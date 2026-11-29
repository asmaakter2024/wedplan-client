import { NextResponse, type NextRequest } from "next/server";

/**
 * Route guard for the private area (Next 16 `proxy` — the old `middleware`
 * convention is deprecated).
 *
 * This runs before a dashboard route is rendered, so a hard refresh on
 * `/dashboard/users` while signed out never flashes private markup and is
 * sent to the sign-in page with a `next` parameter to return to afterwards.
 *
 * It deliberately only checks for the Better Auth session *cookie*: the
 * cookie's signature, the user's role, blocked status and registration state
 * are all verified server-side by the dashboard layout, /api/auth/token and
 * the Express API. Hiding a link is never the security boundary.
 */

/** Better Auth's default session cookie name. */
const SESSION_COOKIE = "better-auth.session_token";

const PRIVATE_PREFIXES = ["/dashboard"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isPrivate = PRIVATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  const isSignupComplete = pathname === "/signup/complete";

  if (!isPrivate && !isSignupComplete) {
    return NextResponse.next();
  }

  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);
  if (hasSession) return NextResponse.next();

  const signInUrl = new URL("/signin", request.url);
  // Remember where the visitor was headed so sign-in can send them back.
  const returnTo = `${pathname}${search}`;
  if (returnTo !== "/dashboard" && returnTo !== "/dashboard/") {
    signInUrl.searchParams.set("next", returnTo);
  }

  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*", "/signup/complete"],
};
