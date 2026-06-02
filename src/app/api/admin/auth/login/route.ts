import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, getSessionSecret, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const validUsername = process.env.ADMIN_USERNAME;
    const validPassword = process.env.ADMIN_PASSWORD;
    const secret        = getSessionSecret();

    if (!validUsername || !validPassword || !secret) {
      console.error("[login] Missing ADMIN_USERNAME, ADMIN_PASSWORD, or ADMIN_SESSION_SECRET.");
      return NextResponse.json(
        { error: "Server not configured. Contact the administrator." },
        { status: 500 },
      );
    }

    const body = await req.json().catch(() => ({}));
    const { username, password } = body as { username?: string; password?: string };

    // Normalise inputs before comparing
    const credentialsValid =
      typeof username === "string" &&
      typeof password === "string" &&
      username.trim() === validUsername &&
      password        === validPassword;

    if (!credentialsValid) {
      // Fixed delay makes timing-based username enumeration impractical
      await new Promise(r => setTimeout(r, 500));
      return NextResponse.json(
        { error: "Incorrect username or password." },
        { status: 401 },
      );
    }

    const token = await createSessionToken(secret);

    const res = NextResponse.json({ success: true });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge:   SESSION_MAX_AGE,
      path:     "/",
    });

    return res;
  } catch (err) {
    console.error("[login] Unexpected error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
