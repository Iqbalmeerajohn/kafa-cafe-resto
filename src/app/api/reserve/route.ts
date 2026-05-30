import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SHEET_NAME = "Reservations";

// ── Server-side validation — mirrors client validation exactly ────────────────
function validate(body: Record<string, unknown>): Record<string, string> {
  const errors: Record<string, string> = {};

  const name   = typeof body.name   === "string" ? body.name.trim()   : "";
  const mobile = typeof body.mobile === "string" ? body.mobile.trim() : "";
  const date   = typeof body.date   === "string" ? body.date          : "";
  const time   = typeof body.time   === "string" ? body.time          : "";

  // guests may arrive as a string ("4") from the browser form, or as a number
  // (4) from a direct API call — both are valid and must pass validation.
  const guestsRaw = body.guests;
  const guestsNum =
    typeof guestsRaw === "number" ? guestsRaw
    : typeof guestsRaw === "string" ? Number(guestsRaw)
    : NaN;

  if (!name)                                          errors.name   = "Full name is required";
  if (!mobile || mobile.length < 10)                  errors.mobile = "Enter a valid 10-digit number";
  if (!date)                                          errors.date   = "Please select a date";
  if (!time)                                          errors.time   = "Please select a time";
  if (!Number.isFinite(guestsNum) || guestsNum < 1)  errors.guests = "Number of guests is required";

  return errors;
}

// ── POST /api/reserve ─────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    // TEMPORARY — remove after confirming env vars are loaded
    console.log({
      GOOGLE_SERVICE_ACCOUNT_EMAIL: !!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      GOOGLE_PRIVATE_KEY: !!process.env.GOOGLE_PRIVATE_KEY,
      GOOGLE_SHEET_ID: !!process.env.GOOGLE_SHEET_ID,
    });

    // ── 1. Guard — all three env vars must be present ──────────────────────
    const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey   = process.env.GOOGLE_PRIVATE_KEY;
    const sheetId      = process.env.GOOGLE_SHEET_ID;

    if (!serviceEmail || !privateKey || !sheetId) {
      console.error("[reserve] One or more environment variables are missing.");
      return NextResponse.json(
        {
          success: false,
          message:
            "Reservation system unavailable. Please call us directly on 063054 67896.",
        },
        { status: 500 }
      );
    }

    // ── 2. Parse body ──────────────────────────────────────────────────────
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // ── 3. Validate ────────────────────────────────────────────────────────
    const errors = validate(body);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // ── 4. Sanitise ────────────────────────────────────────────────────────
    const name     = (body.name     as string).trim();
    const mobile   = (body.mobile   as string).trim();
    const date     = (body.date     as string).trim();
    const time     = (body.time     as string).trim();
    const guests   = Number(body.guests);
    const seating  =
      typeof body.seating === "string" && body.seating.trim()
        ? body.seating.trim()
        : "—";
    const notes    =
      typeof body.requests === "string" && body.requests.trim()
        ? body.requests.trim()
        : "—";

    // ── 5. Auth — Google Service Account ──────────────────────────────────
    // GOOGLE_PRIVATE_KEY in .env.local stores literal \n as a string.
    // The replace converts those back to actual newline characters before
    // passing to the Google auth library.
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: serviceEmail,
        private_key:  privateKey.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // ── 6. Build timestamp in IST ──────────────────────────────────────────
    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone:  "Asia/Kolkata",
      day:       "2-digit",
      month:     "2-digit",
      year:      "numeric",
      hour:      "2-digit",
      minute:    "2-digit",
      hour12:    true,
    });

    // ── 7. Append row to sheet ─────────────────────────────────────────────
    // Column order must match the header row created during setup:
    // A: Timestamp | B: Name | C: Mobile | D: Date | E: Time
    // F: Guests    | G: Seating Preference | H: Status | I: Notes
    await sheets.spreadsheets.values.append({
      spreadsheetId:    sheetId,
      range:            `${SHEET_NAME}!A:I`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[
          timestamp,  // A
          name,       // B
          mobile,     // C
          date,       // D
          time,       // E
          guests,     // F
          seating,    // G
          "Pending",  // H — staff updates this manually to Confirmed/Cancelled
          notes,      // I
        ]],
      },
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("[reserve] Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "Reservation could not be saved. Please call us on 063054 67896.",
      },
      { status: 500 }
    );
  }
}
