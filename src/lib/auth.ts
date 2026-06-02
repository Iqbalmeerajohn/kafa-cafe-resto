// ── Constants ─────────────────────────────────────────────────────────────────

export const SESSION_COOKIE  = "kafa_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours in seconds

// ── Secret resolution ─────────────────────────────────────────────────────────
// Returns the configured ADMIN_SESSION_SECRET, or null if it is missing/blank.
// Callers MUST treat null as a hard configuration error and fail closed —
// never fall back to an empty-string secret, which would make sessions forgeable.
export function getSessionSecret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET;
  return typeof s === "string" && s.trim().length > 0 ? s : null;
}

// ── Web Crypto HMAC helpers ───────────────────────────────────────────────────
// Uses crypto.subtle which is available in:
//   • Edge Runtime (middleware)      — always present
//   • Node.js 18+ (API routes)       — exposed as a global
// No additional packages required.

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string) {
  // No explicit Uint8Array return annotation: that would widen to
  // Uint8Array<ArrayBufferLike>, which crypto.subtle.verify rejects.
  // Inference keeps it as Uint8Array<ArrayBuffer>.
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    arr[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return arr;
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Creates a signed session token: "<timestamp>.<hmac-hex>"
 * The timestamp is the issue time; the HMAC binds it to the secret so it
 * cannot be forged without knowing ADMIN_SESSION_SECRET.
 */
export async function createSessionToken(secret: string): Promise<string> {
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  const ts  = Date.now().toString();
  const key = await importKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ts));
  return `${ts}.${toHex(sig)}`;
}

/**
 * Returns true only if the token has a valid HMAC signature AND is not older
 * than SESSION_MAX_AGE seconds. Rejects anything else silently.
 */
export async function verifySessionToken(
  token: string,
  secret: string,
): Promise<boolean> {
  try {
    if (!secret) return false; // No secret configured → no token can be valid
    const dot = token.lastIndexOf(".");
    if (dot === -1) return false;

    const ts  = token.slice(0, dot);
    const sig = token.slice(dot + 1);

    const age = Date.now() - Number(ts);
    if (isNaN(age) || age < 0 || age > SESSION_MAX_AGE * 1_000) return false;

    const key = await importKey(secret);
    return crypto.subtle.verify(
      "HMAC",
      key,
      fromHex(sig),
      new TextEncoder().encode(ts),
    );
  } catch {
    return false;
  }
}
