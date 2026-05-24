import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = ["/upload", "/library", "/artist/me"];
const REFRESH_COOKIE = "soundcloud_refresh_token";

/**
 * Lightweight client-presence check. Real authorization happens at the API.
 *
 * Because tokens live in localStorage (not cookies), middleware can't truly
 * see the refresh token — so this is a soft gate that the AuthGate component
 * in app/layout.tsx complements with a client-side check. If you later move
 * the refresh token to an HttpOnly cookie, this gate becomes enforceable.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
  if (!isProtected) return NextResponse.next();

  const hasRefreshCookie = request.cookies.has(REFRESH_COOKIE);
  if (hasRefreshCookie) return NextResponse.next();

  // Allow through — client-side AuthGate will redirect if no token in localStorage.
  // This middleware exists as a future hook for cookie-based auth.
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
