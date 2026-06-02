import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import type { Reservation, ReservationStatus } from "@/lib/reservations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SHEET_NAME = "Reservations";
const VALID_STATUSES = new Set<string>(["Pending", "Confirmed", "Rejected"]);

// ── Google Sheets stores dates as day-count serials and times as day-fraction
// serials when the cell is recognised as a date/time type. The POST route uses
// USER_ENTERED which means Google may or may not parse the value depending on
// the sheet locale. Both raw strings and serials must be handled here. ────────

function serialToISO(serial: number): string {
  // Google Sheets epoch: Dec 30 1899 (includes the 1900 leap-year bug offset)
  const msPerDay = 86_400_000;
  const epoch    = Date.UTC(1899, 11, 30); // Dec 30 1899 in UTC
  const date     = new Date(epoch + Math.floor(serial) * msPerDay);
  const y  = date.getUTCFullYear();
  const mo = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d  = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${mo}-${d}`;
}

function serialToHHMM(fraction: number): string {
  const totalMinutes = Math.round((fraction % 1) * 24 * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function parseDate(raw: unknown): string {
  // Serial number from Google Sheets
  if (typeof raw === "number" && raw > 1) return serialToISO(raw);

  if (typeof raw === "string") {
    const s = raw.trim();
    // Already ISO: YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    // Formatted value from Google Sheets in various locales (DD/MM/YYYY, M/D/YYYY …)
    const d = new Date(s);
    if (!isNaN(d.getTime())) {
      const y  = d.getFullYear();
      const mo = String(d.getMonth() + 1).padStart(2, "0");
      const dy = String(d.getDate()).padStart(2, "0");
      return `${y}-${mo}-${dy}`;
    }
    return s; // Return raw string and let the UI format it
  }
  return "";
}

function parseTime(raw: unknown): string {
  // Serial fraction (0 = midnight, 0.5 = noon, 0.8125 = 19:30)
  if (typeof raw === "number" && raw >= 0 && raw < 1) return serialToHHMM(raw);

  if (typeof raw === "string") {
    const s = raw.trim();
    // HH:MM already
    if (/^\d{1,2}:\d{2}$/.test(s)) return s.length === 4 ? `0${s}` : s;
    // h:MM AM/PM
    const match = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (match) {
      let h = parseInt(match[1], 10);
      const m = parseInt(match[2], 10);
      if (match[3].toUpperCase() === "PM" && h !== 12) h += 12;
      if (match[3].toUpperCase() === "AM" && h === 12) h = 0;
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }
    return s;
  }
  return "";
}

// ── GET /api/admin/reservations ───────────────────────────────────────────────
export async function GET() {
  try {
    // ── 1. Env var guard ────────────────────────────────────────────────────
    const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey   = process.env.GOOGLE_PRIVATE_KEY;
    const sheetId      = process.env.GOOGLE_SHEET_ID;

    if (!serviceEmail || !privateKey || !sheetId) {
      console.error("[admin/reservations] Missing environment variables.");
      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    // ── 2. Auth ─────────────────────────────────────────────────────────────
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: serviceEmail,
        private_key:  privateKey.replace(/\\n/g, "\n"),
      },
      // Read-only scope — this route never writes to the sheet
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // ── 3. Read sheet ───────────────────────────────────────────────────────
    // UNFORMATTED_VALUE returns raw numbers for date/time cells (serials)
    // and strings for text cells — gives us full control over formatting.
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range:         `${SHEET_NAME}!A:I`,
      valueRenderOption: "UNFORMATTED_VALUE",
    });

    const rows = response.data.values ?? [];

    // Row 0 is the header row — skip it.
    // Each data row maps to columns A–I in the order the POST route writes them:
    //   [0] Timestamp  [1] Name     [2] Mobile   [3] Date  [4] Time
    //   [5] Guests     [6] Seating  [7] Status   [8] Notes
    const reservations: Reservation[] = rows
      .slice(1)
      .map((row, index) => {
        const rawStatus = String(row[7] ?? "Pending").trim();
        const status: ReservationStatus = VALID_STATUSES.has(rawStatus)
          ? (rawStatus as ReservationStatus)
          : "Pending";

        return {
          id:        `row-${index + 2}`, // row 2 onward (row 1 = header)
          timestamp: String(row[0] ?? "").trim(),
          name:      String(row[1] ?? "").trim(),
          mobile:    String(row[2] ?? "").trim(),
          date:      parseDate(row[3]),
          time:      parseTime(row[4]),
          guests:    Number(row[5]) || 0,
          seating:   String(row[6] ?? "—").trim() || "—",
          status,
          notes:     String(row[8] ?? "—").trim() || "—",
        };
      })
      // Drop rows where the name cell is empty (blank sheet rows)
      .filter(r => r.name.length > 0);

    return NextResponse.json(reservations);

  } catch (err) {
    console.error("[admin/reservations] Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch reservations from Google Sheets." },
      { status: 500 }
    );
  }
}

// ── PATCH /api/admin/reservations ─────────────────────────────────────────────
// Body: { rowId: "row-N", status: "Confirmed" | "Rejected" | "Pending" }
// Updates ONLY the Status cell (column H) of the matching sheet row.
// All other columns (Name, Mobile, Date …) are never touched.
export async function PATCH(req: NextRequest) {
  try {
    const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey   = process.env.GOOGLE_PRIVATE_KEY;
    const sheetId      = process.env.GOOGLE_SHEET_ID;

    if (!serviceEmail || !privateKey || !sheetId) {
      return NextResponse.json(
        { success: false, message: "Server configuration error." },
        { status: 500 }
      );
    }

    // ── Parse body ─────────────────────────────────────────────────────────
    let body: { rowId?: unknown; status?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 }
      );
    }

    const { rowId, status } = body;

    // ── Validate rowId ─────────────────────────────────────────────────────
    if (typeof rowId !== "string" || !rowId.startsWith("row-")) {
      return NextResponse.json(
        { success: false, message: "rowId must be a string in the format 'row-N'." },
        { status: 400 }
      );
    }

    // "row-5" → 5  (sheet row number; row 1 is the header, data starts at row 2)
    const rowNumber = parseInt(rowId.slice(4), 10);
    if (isNaN(rowNumber) || rowNumber < 2) {
      return NextResponse.json(
        { success: false, message: "Invalid rowId." },
        { status: 400 }
      );
    }

    // ── Validate status ────────────────────────────────────────────────────
    if (typeof status !== "string" || !VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { success: false, message: "status must be Pending, Confirmed, or Rejected." },
        { status: 400 }
      );
    }

    // ── Auth ───────────────────────────────────────────────────────────────
    // Write scope required — this route modifies the sheet
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: serviceEmail,
        private_key:  privateKey.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // ── Write — Status column is H ─────────────────────────────────────────
    // RAW preserves the exact string; USER_ENTERED could reformat it.
    await sheets.spreadsheets.values.update({
      spreadsheetId:    sheetId,
      range:            `${SHEET_NAME}!H${rowNumber}`,
      valueInputOption: "RAW",
      requestBody: {
        values: [[status]],
      },
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("[admin/reservations PATCH] Error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to update reservation status." },
      { status: 500 }
    );
  }
}
