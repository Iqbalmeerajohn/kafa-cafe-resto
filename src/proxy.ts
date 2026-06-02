import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySessionToken, getSessionSecret, SESSION_COOKIE } from "@/lib/auth";

// Renamed from the deprecated `middleware` convention to `proxy` (Next.js 16).
// Proxy runs on the Node.js runtime by default — crypto.subtle (used by
// verifySessionToken) is available as a global there.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secret = getSessionSecret(); // null if unset/blank — never "" fallback

  // Routes that require a valid session
  const isProtectedPage = pathname.startsWith("/admin") &&
                           pathname !== "/admin/login";
  const isProtectedApi  = pathname.startsWith("/api/admin") &&
                           !pathname.startsWith("/api/admin/auth");
  // Login page: redirect away if already authenticated
  const isLoginPage     = pathname === "/admin/login";

  if (isProtectedPage || isProtectedApi) {
    // Fail closed: a missing secret is a misconfiguration, never an open door.
    if (!secret) {
      if (isProtectedApi) {
        return NextResponse.json({ error: "Server configuration error." }, { status: 500 });
      }
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    const token = req.cookies.get(SESSION_COOKIE)?.value ?? "";
    const valid = token.length > 0 && await verifySessionToken(token, secret);

    if (!valid) {
      // API callers get 401 JSON; browser navigations get a redirect
      if (isProtectedApi) {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (isLoginPage && secret) {
    const token = req.cookies.get(SESSION_COOKIE)?.value ?? "";
    if (token.length > 0 && await verifySessionToken(token, secret)) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Run on every /admin/* page AND every /api/admin/* endpoint
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
