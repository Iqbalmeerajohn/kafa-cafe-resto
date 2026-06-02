// ── Types ──────────────────────────────────────────────────────────────────────

export type ReservationStatus = "Pending" | "Confirmed" | "Rejected";

export interface Reservation {
  id: string;
  timestamp: string;
  name: string;
  mobile: string;
  date: string;        // ISO: YYYY-MM-DD
  time: string;        // 24h: HH:MM
  guests: number;
  seating: string;
  status: ReservationStatus;
  notes: string;
}

// ── Data access ────────────────────────────────────────────────────────────────
// Calls GET /api/admin/reservations which reads live data from Google Sheets.
// The dashboard component calls this function and handles loading/error state.
export async function fetchReservations(): Promise<Reservation[]> {
  const res = await fetch("/api/admin/reservations", { cache: "no-store" });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? `HTTP ${res.status}`);
  }
  return res.json();
}
