"use client";

import { useState, useMemo, useEffect, useCallback, useRef, Fragment } from "react";
import { fetchReservations, type Reservation, type ReservationStatus } from "@/lib/reservations";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${day} ${months[month - 1]} ${year}`;
}

function formatTime(timeStr: string): string {
  if (!timeStr) return "—";
  const [h, m] = timeStr.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return timeStr;
  const period = h >= 12 ? "PM" : "AM";
  const hour   = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

// ── Date categorisation ─────────────────────────────────────────────────────────
type DateCategory = "Today" | "Upcoming" | "Past";

// Current date in the cafe's timezone (IST), formatted YYYY-MM-DD.
// en-CA locale yields YYYY-MM-DD, which compares lexicographically as a date.
// Computed in Asia/Kolkata so categorisation matches the cafe's wall clock
// regardless of the admin's device timezone.
function todayISTDateStr(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

function getCategory(dateStr: string, today: string): DateCategory {
  // Malformed/empty dates fall into Past so they never clutter daily ops views.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return "Past";
  if (dateStr === today) return "Today";
  return dateStr > today ? "Upcoming" : "Past";
}

// Ascending by date then time (earliest first).
function cmpByDateTimeAsc(a: Reservation, b: Reservation): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  if (a.time !== b.time) return a.time < b.time ? -1 : 1;
  return 0;
}

const CATEGORY_META: Record<DateCategory, { label: string; dot: string; text: string }> = {
  Today:    { label: "Today's Reservations",  dot: "bg-orange-400", text: "text-orange-400" },
  Upcoming: { label: "Upcoming Reservations", dot: "bg-sky-400",    text: "text-sky-400" },
  Past:     { label: "Past Reservations",     dot: "bg-white/30",   text: "text-white/45" },
};

// ── Sub-components ────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ReservationStatus }) {
  const styles: Record<ReservationStatus, string> = {
    Pending:   "bg-amber-500/15 text-amber-400 border border-amber-500/25",
    Confirmed: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
    Rejected:  "bg-red-500/15 text-red-400 border border-red-500/25",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function Avatar({ name }: { name: string }) {
  const initial = name?.trim()[0]?.toUpperCase() ?? "?";
  return (
    <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0">
      {initial}
    </div>
  );
}

type FilterKey = "All" | "Today" | "Upcoming" | "Past" | ReservationStatus;

interface StatCardProps {
  label: string;
  value: number;
  accent: "neutral" | "orange" | "amber" | "emerald" | "red";
  active: boolean;
  loading: boolean;
  onClick: () => void;
}

function StatCard({ label, value, accent, active, loading, onClick }: StatCardProps) {
  const accentMap = {
    neutral: {
      glow:   "group-hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]",
      border: active ? "border-white/25" : "border-white/10",
      num:    "text-white",
      dot:    "bg-white/40",
    },
    orange: {
      glow:   "group-hover:shadow-[0_0_40px_rgba(251,146,60,0.14)]",
      border: active ? "border-orange-500/40" : "border-white/10",
      num:    "text-orange-400",
      dot:    "bg-orange-400",
    },
    amber: {
      glow:   "group-hover:shadow-[0_0_40px_rgba(245,158,11,0.12)]",
      border: active ? "border-amber-500/40" : "border-white/10",
      num:    "text-amber-400",
      dot:    "bg-amber-400",
    },
    emerald: {
      glow:   "group-hover:shadow-[0_0_40px_rgba(16,185,129,0.12)]",
      border: active ? "border-emerald-500/40" : "border-white/10",
      num:    "text-emerald-400",
      dot:    "bg-emerald-400",
    },
    red: {
      glow:   "group-hover:shadow-[0_0_40px_rgba(239,68,68,0.12)]",
      border: active ? "border-red-500/40" : "border-white/10",
      num:    "text-red-400",
      dot:    "bg-red-400",
    },
  };
  const c = accentMap[accent];

  return (
    <button
      onClick={onClick}
      className={`
        group w-full text-left
        rounded-[20px] md:rounded-[24px]
        border ${c.border}
        bg-white/[0.03] hover:bg-white/[0.05]
        p-5 md:p-6
        transition-all duration-300
        ${c.glow}
        cursor-pointer
      `}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-2 h-2 rounded-full ${c.dot}`} />
        <p className="text-xs text-white/45 uppercase tracking-widest font-medium">{label}</p>
      </div>
      {loading ? (
        <div className="h-10 w-12 rounded-lg bg-white/[0.06] animate-pulse" />
      ) : (
        <p className={`text-4xl font-black tracking-tight ${c.num}`}>{value}</p>
      )}
    </button>
  );
}

// ── Skeleton row ──────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr className="border-b border-white/[0.05]">
      {[48, 32, 24, 20, 12, 28, 20, 40, 28, 20].map((w, i) => (
        <td key={i} className="px-5 py-4">
          <div
            className="h-3.5 rounded-full bg-white/[0.06] animate-pulse"
            style={{ width: `${w * 3}px`, maxWidth: "100%" }}
          />
        </td>
      ))}
    </tr>
  );
}

// ── Action buttons ────────────────────────────────────────────────────────────

interface ActionButtonsProps {
  rowId:      string;
  status:     ReservationStatus;
  isUpdating: boolean;
  onUpdate:   (rowId: string, status: ReservationStatus) => void;
}

function ActionButtons({ rowId, status, isUpdating, onUpdate }: ActionButtonsProps) {
  if (isUpdating) {
    return (
      <div className="flex items-center justify-center w-8 h-6">
        <div className="w-3.5 h-3.5 border-[1.5px] border-white/15 border-t-white/50 rounded-full animate-spin" />
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 flex-nowrap">
      {status !== "Confirmed" && (
        <button
          type="button"
          onClick={() => onUpdate(rowId, "Confirmed")}
          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/15 active:scale-95 transition-all duration-150 whitespace-nowrap"
        >
          Confirm
        </button>
      )}
      {status !== "Rejected" && (
        <button
          type="button"
          onClick={() => onUpdate(rowId, "Rejected")}
          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-red-500/25 text-red-400 hover:bg-red-500/15 active:scale-95 transition-all duration-150 whitespace-nowrap"
        >
          Reject
        </button>
      )}
    </div>
  );
}

// ── Toast notification ────────────────────────────────────────────────────────

interface ToastMsg { message: string; type: "error" }

function ToastNotification({ toast, onClose }: { toast: ToastMsg; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-red-500/30 bg-[#0c0c0c] shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl">
      <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
      <span className="text-red-400 text-sm font-medium whitespace-nowrap">{toast.message}</span>
      <button
        onClick={onClose}
        className="ml-1 text-red-400/40 hover:text-red-400 transition-colors duration-150"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// ── Reservation row (desktop) ──────────────────────────────────────────────────

interface RowProps {
  res:        Reservation;
  index:      number;
  isUpdating: boolean;
  onUpdate:   (rowId: string, status: ReservationStatus) => void;
}

function ReservationRow({ res, index, isUpdating, onUpdate }: RowProps) {
  return (
    <tr className={`border-b border-white/[0.05] hover:bg-white/[0.025] transition-colors duration-150 ${index % 2 !== 0 ? "bg-white/[0.01]" : ""}`}>
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar name={res.name} />
          <span className="text-sm font-medium text-white/90">{res.name}</span>
        </div>
      </td>
      <td className="px-5 py-4">
        <a href={`tel:${res.mobile}`} className="text-sm text-white/60 hover:text-orange-400 transition-colors duration-150 font-mono tracking-wide">
          {res.mobile}
        </a>
      </td>
      <td className="px-5 py-4"><span className="text-sm text-white/70">{formatDate(res.date)}</span></td>
      <td className="px-5 py-4"><span className="text-sm text-white/70 font-mono">{formatTime(res.time)}</span></td>
      <td className="px-5 py-4"><span className="text-sm text-white/70">{res.guests}</span></td>
      <td className="px-5 py-4"><span className="text-sm text-white/55">{res.seating}</span></td>
      <td className="px-5 py-4"><StatusBadge status={res.status} /></td>
      <td className="px-5 py-4 max-w-[200px]">
        <span className="text-sm text-white/40 truncate block" title={res.notes !== "—" ? res.notes : undefined}>
          {res.notes}
        </span>
      </td>
      <td className="px-5 py-4">
        <span className="text-xs text-white/35 font-mono whitespace-nowrap">{res.timestamp || "—"}</span>
      </td>
      <td className="px-5 py-4">
        <ActionButtons rowId={res.id} status={res.status} isUpdating={isUpdating} onUpdate={onUpdate} />
      </td>
    </tr>
  );
}

// ── Reservation card (mobile) ──────────────────────────────────────────────────

function ReservationCard({ res, isUpdating, onUpdate }: Omit<RowProps, "index">) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={res.name} />
          <div>
            <p className="font-semibold text-white text-sm">{res.name}</p>
            <a href={`tel:${res.mobile}`} className="text-white/45 text-xs hover:text-orange-400 transition-colors duration-150 font-mono">
              {res.mobile}
            </a>
          </div>
        </div>
        <StatusBadge status={res.status} />
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-0.5 font-medium">Date</p>
          <p className="text-white/75">{formatDate(res.date)}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-0.5 font-medium">Time</p>
          <p className="text-white/75 font-mono">{formatTime(res.time)}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-0.5 font-medium">Guests</p>
          <p className="text-white/75">{res.guests} {res.guests === 1 ? "guest" : "guests"}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-0.5 font-medium">Seating</p>
          <p className="text-white/75">{res.seating}</p>
        </div>
      </div>
      {res.notes !== "—" && (
        <div className="border-t border-white/[0.06] pt-3">
          <p className="text-[10px] text-white/30 uppercase tracking-widest mb-1 font-medium">Notes</p>
          <p className="text-white/55 text-xs leading-relaxed">{res.notes}</p>
        </div>
      )}
      <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between gap-3">
        <ActionButtons rowId={res.id} status={res.status} isUpdating={isUpdating} onUpdate={onUpdate} />
        {res.timestamp && (
          <span className="text-[10px] text-white/25 font-mono shrink-0" title="Created at">
            {res.timestamp}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────────

const FILTERS: FilterKey[] = ["All", "Today", "Upcoming", "Past", "Pending", "Confirmed", "Rejected"];

const filterStyles: Record<FilterKey, { active: string; inactive: string }> = {
  All:       { active: "bg-white/12 text-white border-white/25",                   inactive: "text-white/45 border-white/10 hover:border-white/20 hover:text-white/70" },
  Today:     { active: "bg-orange-500/20 text-orange-400 border-orange-500/35",    inactive: "text-white/45 border-white/10 hover:border-orange-500/25 hover:text-orange-400/70" },
  Upcoming:  { active: "bg-sky-500/20 text-sky-400 border-sky-500/35",             inactive: "text-white/45 border-white/10 hover:border-sky-500/25 hover:text-sky-400/70" },
  Past:      { active: "bg-white/12 text-white/80 border-white/25",                inactive: "text-white/45 border-white/10 hover:border-white/20 hover:text-white/70" },
  Pending:   { active: "bg-amber-500/20 text-amber-400 border-amber-500/35",       inactive: "text-white/45 border-white/10 hover:border-amber-500/25 hover:text-amber-400/70" },
  Confirmed: { active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/35", inactive: "text-white/45 border-white/10 hover:border-emerald-500/25 hover:text-emerald-400/70" },
  Rejected:  { active: "bg-red-500/20 text-red-400 border-red-500/35",             inactive: "text-white/45 border-white/10 hover:border-red-500/25 hover:text-red-400/70" },
};

const POLL_MS = 10_000;

export default function AdminDashboard() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading]           = useState(true);
  const [initError, setInitError]       = useState<string | null>(null);
  const [pollError, setPollError]       = useState(false);
  const [refreshing, setRefreshing]     = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  // A 1s ticker used only to re-render the "synced ago" label. secondsAgo is
  // derived from (now - lastSyncedAt), so it needs no synchronous reset.
  const [now, setNow]                   = useState(() => Date.now());
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [search, setSearch]             = useState("");
  // Serialised snapshot of the last successful fetch — used for change detection
  const prevDataRef                      = useRef<string>("");
  // Mirror of reservations state in a ref so updateStatus can read current data
  // without being listed as a dependency (avoids stale closure issues)
  const reservationsRef                  = useRef<Reservation[]>([]);
  const [updating, setUpdating]          = useState<Record<string, boolean>>({});
  const [toast, setToast]               = useState<ToastMsg | null>(null);

  // ── Initial load + manual refresh ─────────────────────────────────────────
  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setInitError(null);

    try {
      const data = await fetchReservations();
      const snap = JSON.stringify(data);
      prevDataRef.current = snap;
      setReservations(data);
      setLastSyncedAt(new Date());
      setPollError(false);
    } catch (err) {
      if (isRefresh) {
        // Soft error on manual refresh: keep existing rows visible, show red dot
        setPollError(true);
      } else {
        setInitError(err instanceof Error ? err.message : "Failed to load reservations.");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // ── Background poll — silent, only mutates state when data changed ────────
  const pollData = useCallback(async () => {
    try {
      const data = await fetchReservations();
      const snap = JSON.stringify(data);
      if (snap !== prevDataRef.current) {
        prevDataRef.current = snap;
        setReservations(data);        // triggers re-render only on real changes
      }
      setLastSyncedAt(new Date());    // always update to reset "Xs ago" counter
      setPollError(false);
    } catch {
      setPollError(true);             // red dot; existing data stays; keeps retrying
    }
  }, []);

  // Mount: initial load. `loading` already defaults to true, so loadData's
  // synchronous setLoading(true) is a no-op value bail-out — no cascading
  // render actually occurs. The lint rule can't see that statically.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { loadData(); }, [loadData]);

  // Start polling only after the initial load succeeds.
  // If the initial load errored, the user must click Retry first.
  useEffect(() => {
    if (loading || initError) return;
    const id = setInterval(pollData, POLL_MS);
    return () => clearInterval(id);
  }, [loading, initError, pollData]);

  // Single 1s ticker driving the "synced ago" label. setState lives in the
  // interval callback (not synchronously in the effect body), and the displayed
  // value is derived below — so a successful poll updating lastSyncedAt makes
  // the label read "just now" on the very next render with no manual reset.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(id);
  }, []);

  // Keep reservationsRef in sync so updateStatus always reads current data
  useEffect(() => { reservationsRef.current = reservations; }, [reservations]);

  // Auto-dismiss toast after 3.5 s
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3_500);
    return () => clearTimeout(id);
  }, [toast]);

  // ── Status update ─────────────────────────────────────────────────────────
  // Optimistic: local state updates instantly; API call confirms in background.
  // On failure: state reverts and prevDataRef is restored so the next poll
  // doesn't overwrite our revert with the still-updating sheet value.
  const updateStatus = useCallback(async (rowId: string, newStatus: ReservationStatus) => {
    const prevReservations = reservationsRef.current;
    const prevSnap         = prevDataRef.current;

    // Optimistic update — apply locally before the API responds
    const optimistic = prevReservations.map(r =>
      r.id === rowId ? { ...r, status: newStatus } : r
    );
    setReservations(optimistic);
    prevDataRef.current = JSON.stringify(optimistic);
    setUpdating(prev => ({ ...prev, [rowId]: true }));

    try {
      const res = await fetch("/api/admin/reservations", {
        method:  "PATCH",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ rowId, status: newStatus }),
      });

      const data: { success: boolean; message?: string } = await res.json();

      if (!res.ok || !data.success) {
        // Revert optimistic update
        setReservations(prevReservations);
        prevDataRef.current = prevSnap;
        setToast({ message: data.message ?? "Failed to update status.", type: "error" });
      }
      // On success the optimistic state already matches Google Sheets — no further action
    } catch {
      setReservations(prevReservations);
      prevDataRef.current = prevSnap;
      setToast({ message: "Connection error. Please try again.", type: "error" });
    } finally {
      setUpdating(prev => {
        const next = { ...prev };
        delete next[rowId];
        return next;
      });
    }
  }, []); // stable — reads from refs, writes via setters

  // Today's date in IST. Computed every render; because the seconds counter
  // re-renders the component once per second, this rolls over within 1s of
  // midnight without any extra timer. Memos below depend on its string value,
  // so they only recompute when the date actually changes.
  const today = todayISTDateStr();

  // Seconds since the last successful sync, derived from the 1s `now` ticker.
  const secondsAgo = lastSyncedAt
    ? Math.max(0, Math.floor((now - lastSyncedAt.getTime()) / 1000))
    : 0;

  // ── Derived stats (always from full unfiltered dataset) ───────────────────
  const total      = reservations.length;
  const todayCount = reservations.filter(r => getCategory(r.date, today) === "Today").length;
  const pending    = reservations.filter(r => r.status === "Pending").length;
  const confirmed  = reservations.filter(r => r.status === "Confirmed").length;
  const rejected   = reservations.filter(r => r.status === "Rejected").length;

  // ── Filtered + searched view ──────────────────────────────────────────────
  const filtered = useMemo(() => {
    let result = reservations;

    // Date-category filters
    if (activeFilter === "Today" || activeFilter === "Upcoming" || activeFilter === "Past") {
      result = result.filter(r => getCategory(r.date, today) === activeFilter);
    }
    // Status filters
    else if (activeFilter === "Pending" || activeFilter === "Confirmed" || activeFilter === "Rejected") {
      result = result.filter(r => r.status === activeFilter);
    }

    const q = search.trim().toLowerCase();
    if (q) result = result.filter(r => r.name.toLowerCase().includes(q) || r.mobile.includes(q));
    return result;
  }, [reservations, activeFilter, search, today]);

  // ── Grouped + sorted sections ─────────────────────────────────────────────
  // Whatever survives filtering is split into Today / Upcoming / Past, always
  // rendered in that order. Today & Upcoming sort earliest-first (next up);
  // Past sorts most-recent-first. Empty groups are dropped.
  const sections = useMemo(() => {
    const groups: Record<DateCategory, Reservation[]> = { Today: [], Upcoming: [], Past: [] };
    for (const r of filtered) groups[getCategory(r.date, today)].push(r);

    groups.Today.sort(cmpByDateTimeAsc);
    groups.Upcoming.sort(cmpByDateTimeAsc);
    groups.Past.sort((a, b) => -cmpByDateTimeAsc(a, b));

    return (["Today", "Upcoming", "Past"] as DateCategory[])
      .map(key => ({ key, rows: groups[key] }))
      .filter(s => s.rows.length > 0);
  }, [filtered, today]);

  function handleStatClick(filter: FilterKey) {
    setActiveFilter(filter);
    setSearch("");
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-8">

      {/* ── Page heading ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Reservation Management
          </h1>
          <p className="text-white/40 text-sm mt-1">
            Live data from Google Sheets
          </p>
        </div>

        {/* Status + refresh */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/[0.03]">
            <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
              loading    ? "bg-amber-400 animate-pulse"
              : pollError ? "bg-red-400"
              : "bg-emerald-400"
            }`} />
            <span className={`text-xs font-medium transition-colors duration-300 ${pollError ? "text-red-400/70" : "text-white/40"}`}>
              {loading ? "Loading…" : pollError ? "Connection issue" : "Live"}
            </span>
            {!loading && !pollError && lastSyncedAt && (
              <span className="text-[10px] text-white/25 hidden sm:block">
                · {secondsAgo === 0 ? "just now" : `${secondsAgo}s ago`}
              </span>
            )}
            {!loading && pollError && (
              <span className="text-[10px] text-red-400/40 hidden sm:block">· Retrying…</span>
            )}
          </div>
          <button
            onClick={() => loadData(true)}
            disabled={loading || refreshing}
            title="Refresh data"
            className="w-9 h-9 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 flex items-center justify-center text-white/40 hover:text-white/70 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <svg
              className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
              fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Error state ───────────────────────────────────────────────────── */}
      {initError && (
        <div className="rounded-[20px] border border-red-500/25 bg-red-500/[0.06] p-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-full bg-red-500/15 border border-red-500/25 flex items-center justify-center shrink-0 mt-0.5">
            <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-red-400 font-semibold text-sm mb-0.5">Failed to load reservations</p>
            <p className="text-red-400/60 text-xs">{initError}</p>
          </div>
          <button
            onClick={() => loadData()}
            className="shrink-0 px-4 py-2 rounded-xl bg-red-500/15 border border-red-500/25 text-red-400 text-xs font-medium hover:bg-red-500/25 transition-colors duration-200"
          >
            Retry
          </button>
        </div>
      )}

      {/* ── Stats row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        <StatCard label="Total"     value={total}      accent="neutral" active={activeFilter === "All"}       loading={loading} onClick={() => handleStatClick("All")} />
        <StatCard label="Today"     value={todayCount} accent="orange"  active={activeFilter === "Today"}     loading={loading} onClick={() => handleStatClick("Today")} />
        <StatCard label="Pending"   value={pending}    accent="amber"   active={activeFilter === "Pending"}   loading={loading} onClick={() => handleStatClick("Pending")} />
        <StatCard label="Confirmed" value={confirmed}  accent="emerald" active={activeFilter === "Confirmed"} loading={loading} onClick={() => handleStatClick("Confirmed")} />
        <StatCard label="Rejected"  value={rejected}   accent="red"     active={activeFilter === "Rejected"}  loading={loading} onClick={() => handleStatClick("Rejected")} />
      </div>

      {/* ── Search + filter bar ───────────────────────────────────────────── */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or mobile..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-2xl pl-11 pr-10 py-3.5 text-white placeholder-white/30 outline-none focus:border-orange-400 transition-colors duration-200 text-sm"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        {/* Quick filter tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {FILTERS.map(filter => {
            const styles  = filterStyles[filter];
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => { setActiveFilter(filter); setSearch(""); }}
                className={`px-4 py-2.5 rounded-xl border text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${isActive ? styles.active : styles.inactive}`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Results count ─────────────────────────────────────────────────── */}
      {!loading && (
        <p className="text-xs text-white/30 -mt-4">
          {filtered.length} {filtered.length === 1 ? "reservation" : "reservations"} shown
        </p>
      )}

      {/* ── Desktop table (md+) ───────────────────────────────────────────── */}
      <div className="hidden md:block rounded-[24px] border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                {["Name","Mobile","Date","Time","Guests","Seating","Status","Notes","Created","Actions"].map(col => (
                  <th key={col} className="px-5 py-4 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Loading skeleton */}
              {loading && Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}

              {/* Grouped sections: Today → Upcoming → Past */}
              {!loading && sections.map(section => {
                const meta = CATEGORY_META[section.key];
                return (
                  <Fragment key={section.key}>
                    <tr className="bg-white/[0.02]">
                      <td colSpan={10} className="px-5 py-3 border-b border-white/10">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                          <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${meta.text}`}>
                            {meta.label}
                          </span>
                          <span className="text-[11px] text-white/25">({section.rows.length})</span>
                        </div>
                      </td>
                    </tr>
                    {section.rows.map((res, i) => (
                      <ReservationRow
                        key={res.id}
                        res={res}
                        index={i}
                        isUpdating={!!updating[res.id]}
                        onUpdate={updateStatus}
                      />
                    ))}
                  </Fragment>
                );
              })}

              {/* Empty state inside table */}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-5 py-16 text-center">
                    <p className="text-white/35 font-medium mb-1">No reservations found</p>
                    <p className="text-white/20 text-sm">Try a different search or filter</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Mobile cards (below md) ───────────────────────────────────────── */}
      <div className="md:hidden space-y-6">

        {/* Loading skeleton */}
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5 space-y-4 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/[0.06]" />
                  <div className="space-y-2">
                    <div className="h-3 w-28 rounded-full bg-white/[0.06]" />
                    <div className="h-2.5 w-20 rounded-full bg-white/[0.04]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[1,2,3,4].map(n => <div key={n} className="h-8 rounded-lg bg-white/[0.04]" />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grouped sections: Today → Upcoming → Past */}
        {!loading && sections.map(section => {
          const meta = CATEGORY_META[section.key];
          return (
            <div key={section.key} className="space-y-3">
              <div className="flex items-center gap-2.5 px-1">
                <div className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${meta.text}`}>
                  {meta.label}
                </span>
                <span className="text-[11px] text-white/25">({section.rows.length})</span>
              </div>
              {section.rows.map(res => (
                <ReservationCard
                  key={res.id}
                  res={res}
                  isUpdating={!!updating[res.id]}
                  onUpdate={updateStatus}
                />
              ))}
            </div>
          );
        })}

        {/* Mobile empty state */}
        {!loading && filtered.length === 0 && (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.02] flex flex-col items-center justify-center py-16 text-center">
            <p className="text-white/35 font-medium mb-1">No reservations found</p>
            <p className="text-white/20 text-sm">Try a different search or filter</p>
          </div>
        )}
      </div>

      {/* Toast — rendered outside the scroll flow so it always floats above content */}
      {toast && <ToastNotification toast={toast} onClose={() => setToast(null)} />}

    </div>
  );
}
