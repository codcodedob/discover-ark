"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type SearchEvent = {
  id: string;
  created_at: string;
  raw_query: string;
  matched_key: string | null;
  ark_name: string | null;
  user_agent: string | null;
  referrer: string | null;
};

export default function LogsPage() {
  const [events, setEvents] = useState<SearchEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase
        .from("search_events")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);

      if (error) {
        console.error("Failed to fetch logs:", error);
      } else if (data) {
        setEvents(data as SearchEvent[]);
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of events) {
      const key = e.ark_name || "Unknown";
      map[key] = (map[key] || 0) + 1;
    }
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [events]);

  return (
    <main className="min-h-screen bg-black text-slate-100 px-4 py-8 flex justify-center">
      <div className="w-full max-w-5xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            DOBe Digital Ark · Search Logs
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Internal dashboard showing what apps people are typing into the
            Discover page, and which Ark alternatives are being shown.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
            <h2 className="text-sm font-semibold mb-3">
              Top Ark alternatives (last {events.length || 0} searches)
            </h2>
            {counts.length === 0 ? (
              <p className="text-xs text-slate-500">
                No data yet. Try using the Discover page a few times.
              </p>
            ) : (
              <ul className="space-y-1 text-xs">
                {counts.map(([ark, count]) => (
                  <li
                    key={ark}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{ark}</span>
                    <span className="text-slate-400">{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-400 space-y-1">
            <p>
              <span className="font-semibold text-slate-100">Tip:</span> Use
              this page to see which apps you should prioritize building full
              Ark modules for (Cash App → DOBe Pay, FaceTime → Live Rooms,
              etc.).
            </p>
            <p>
              You can also export this table from Supabase directly into CSV for
              deeper analysis.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Recent searches</h2>
            {loading && (
              <span className="text-[11px] text-slate-500">Loading…</span>
            )}
          </div>

          <div className="overflow-auto max-h-[420px]">
            <table className="w-full text-[11px] text-left border-collapse">
              <thead className="bg-slate-900 sticky top-0">
                <tr>
                  <th className="px-2 py-1 border-b border-slate-800">
                    Time
                  </th>
                  <th className="px-2 py-1 border-b border-slate-800">
                    Raw Query
                  </th>
                  <th className="px-2 py-1 border-b border-slate-800">
                    Matched Key
                  </th>
                  <th className="px-2 py-1 border-b border-slate-800">
                    Ark Name
                  </th>
                </tr>
              </thead>
              <tbody>
                {events.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-900/60">
                    <td className="px-2 py-1 border-b border-slate-900 text-slate-500 whitespace-nowrap">
                      {new Date(e.created_at).toLocaleString()}
                    </td>
                    <td className="px-2 py-1 border-b border-slate-900 max-w-[140px] truncate">
                      {e.raw_query}
                    </td>
                    <td className="px-2 py-1 border-b border-slate-900 max-w-[120px] truncate text-slate-400">
                      {e.matched_key || "—"}
                    </td>
                    <td className="px-2 py-1 border-b border-slate-900 max-w-[140px] truncate text-sky-300">
                      {e.ark_name || "—"}
                    </td>
                  </tr>
                ))}
                {events.length === 0 && !loading && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-2 py-4 text-center text-slate-500"
                    >
                      No logs yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
