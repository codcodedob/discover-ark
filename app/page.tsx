"use client";

import { useMemo, useState } from "react";
import * as htmlToImage from "html-to-image";
import { supabase } from "@/lib/supabaseClient";

type ArkApp = {
  arkName: string;
  arkTagline: string;
  description: string;
  pill: string;
  link?: string;
};

const APP_MAP: Record<string, ArkApp> = {
  instagram: {
    arkName: "DMNDX Live",
    arkTagline: "Long-form creative storytelling for artists.",
    description:
      "Instead of chasing short-form algorithms, DMNDX Live is built for cinematic drops, DOBe Movie episodes, and long-form vision sense of your life.",
    pill: "Instagram → DMNDX Live",
    link: "https://dmndx.live",
  },
  ig: {
    arkName: "DMNDX Live",
    arkTagline: "Long-form creative storytelling for artists.",
    description:
      "Your visual identity, but treated like art. Episodes, premieres, and DOBe Movie instead of disposable clips.",
    pill: "IG → DMNDX Live",
  },
  notes: {
    arkName: "Vision Board",
    arkTagline: "Your life as a visual universe.",
    description:
      "Take scattered notes and turn them into a scrollable, living storyboard of goals, scenes, and milestones.",
    pill: "Notes → Vision Board",
  },
  calendar: {
    arkName: "Times Dashboard",
    arkTagline: "Time, energy, and output – all mapped.",
    description:
      "Not just dates and dots. Times Dashboard shows how your time flows across projects, sessions, and seasons.",
    pill: "Calendar → Times Dashboard",
  },
  spotify: {
    arkName: "Sense",
    arkTagline: "Music identity, royalties, and soundwaves.",
    description:
      "Upload, fingerprint, and track your sound across Sense. It’s Spotify plus creator analytics and soundwave dashboards.",
    pill: "Spotify → Sense",
  },
  soundcloud: {
    arkName: "Sense",
    arkTagline: "Next-gen distribution and sound identity.",
    description:
      "All your sounds and live sets inside an AI-aware distribution system built for the DOBe Ark.",
    pill: "SoundCloud → Sense",
  },
  "cash app": {
    arkName: "DOBe Pay",
    arkTagline: "Money flows tied to your work and sessions.",
    description:
      "Peer-to-peer payments, tips, and payouts that plug into your creator dashboard and EnterTime records.",
    pill: "Cash App → DOBe Pay",
  },
  venmo: {
    arkName: "DOBe Pay",
    arkTagline: "Unified wallet for your Ark life.",
    description:
      "Move money between friends, fans, and collaborators inside the same OS you use to create.",
    pill: "Venmo → DOBe Pay",
  },
  facetime: {
    arkName: "DOBe Live Rooms",
    arkTagline: "Face-to-face sessions inside the Ark.",
    description:
      "Persistent rooms for sessions, classes, collaborations, and check-ins that live alongside your projects and shows.",
    pill: "FaceTime → DOBe Live Rooms",
  },
  chatgpt: {
    arkName: "Ark AI Studio",
    arkTagline: "AI tuned to your projects, not random prompts.",
    description:
      "Teaching modules, Poets Park lessons, and creator workflows powered by AI that knows your sessions and goals.",
    pill: "AI Apps → Ark AI Studio",
  },
  myfitnesspal: {
    arkName: "H2EAT",
    arkTagline: "Lifestyle and molecular nutrition OS.",
    description:
      "Not just calories. H2EAT uses Cast Iron Logic to map food, mood, seasons, and performance into one daily system.",
    pill: "MyFitnessPal → H2EAT",
  },
  notion: {
    arkName: "ArcSession",
    arkTagline: "Control room for your whole ecosystem.",
    description:
      "Projects, apps, and sessions wired together. ArcSession is where you manage the full Digital Ark from one interface.",
    pill: "Notion → ArcSession",
  },
  "google docs": {
    arkName: "ArcSession",
    arkTagline: "Projects, docs, and systems in one OS.",
    description:
      "Replace scattered folders with a unified Ark session for each idea or venture.",
    pill: "Docs → ArcSession",
  },
  indeed: {
    arkName: "EnterTime",
    arkTagline: "Instant work and roles matched to your profile.",
    description:
      "EnterTime matches you to shifts and roles by SOC codes, skills, and location.",
    pill: "Indeed → EnterTime",
  },
  salesforce: {
    arkName: "Conversion OS",
    arkTagline: "Pitch tracking and AI conversion insights.",
    description:
      "Track who you pitched, what you said, and which approach actually converts – built for founders and deal-makers.",
    pill: "CRM → Conversion OS",
  },
  hubspot: {
    arkName: "Conversion OS",
    arkTagline: "Personal CRM for your pitches.",
    description:
      "Your daily pitch log and deal memory, tuned by AI to increase your close rate over time.",
    pill: "CRM → Conversion OS",
  },
  tiktok: {
    arkName: "DOBe Movie / Vision Sense",
    arkTagline: "Long-form story of your life.",
    description:
      "Short-form is a clip. Vision Sense is your storyline – DOBe Movie episodes, documentaries, tour logs, and life arcs.",
    pill: "TikTok → DOBe Movie",
  },
  youtube: {
    arkName: "DMNDX Cinema",
    arkTagline: "Curated cinematic home for your work.",
    description:
      "Your films, live shows, and long-form content framed as cinema, not just uploads.",
    pill: "YouTube → DMNDX Cinema",
  },
  "uber eats": {
    arkName: "H2EAT Delivery",
    arkTagline: "Cuisine, grocery, and meal kits tied to your lifestyle OS.",
    description:
      "Not random orders – deliveries that plug into your nutrition model and daily plan.",
    pill: "Food Apps → H2EAT Delivery",
  },
  doordash: {
    arkName: "H2EAT Delivery",
    arkTagline: "Cuisine mapped to your nutrition blueprint.",
    description:
      "Order in a way that still respects your H2EAT profile and Cast Iron Logic.",
    pill: "Food Apps → H2EAT Delivery",
  },
};

const FALLBACK_APP: ArkApp = {
  arkName: "ArcSession",
  arkTagline: "Your personal control room in the Digital Ark.",
  description:
    "This app isn't mapped yet, but ArcSession connects all tools and modules of the Ark into one OS.",
  pill: "Discover your Ark stack",
  link: "https://arcsession.dmndx.live",
};

const EXAMPLES = [
  "Instagram",
  "Notes",
  "Calendar",
  "Spotify",
  "Cash App",
  "FaceTime",
  "ChatGPT",
  "Indeed",
];

function normalize(text: string) {
  return text.toLowerCase().trim();
}

async function logSearch(
  raw: string,
  matchedKey: string | null,
  arkName: string
) {
  try {
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : null;
    const ref = typeof document !== "undefined" ? document.referrer : null;

    await supabase.from("search_events").insert({
      raw_query: raw,
      matched_key: matchedKey,
      ark_name: arkName,
      user_agent: ua,
      referrer: ref,
    });
  } catch (err) {
    console.error("Logging failed:", err);
  }
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const result = useMemo<ArkApp>(() => {
    return activeKey ? APP_MAP[activeKey] ?? FALLBACK_APP : FALLBACK_APP;
  }, [activeKey]);

  async function handleSearch(input?: string) {
    const raw = (input ?? query).trim();
    if (!raw) {
      setActiveKey(null);
      return;
    }

    const key = normalize(raw);
    let match: string | null = null;

    if (APP_MAP[key]) {
      match = key;
    } else {
      match = Object.keys(APP_MAP).find((k) => key.includes(k)) ?? null;
    }

    setActiveKey(match);
    const ark = match ? APP_MAP[match] : FALLBACK_APP;
    // fire-and-forget log
    void logSearch(raw, match, ark.arkName);
  }

  async function handleDownloadPoster() {
    const node = document.getElementById("hero-poster");
    if (!node) return;
    try {
      const dataUrl = await htmlToImage.toPng(node, {
        pixelRatio: 5, // high-res for Staples
      });
      const link = document.createElement("a");
      link.download = "dobe-digital-ark-poster.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl py-10 space-y-10">
        {/* HERO POSTER WRAP (for export) */}
        <section id="hero-poster" className="space-y-8">
          {/* Badge */}
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-xs text-slate-400">
              DOBe Digital Ark · App Replacement Finder
            </span>
          </div>

          {/* Hero text */}
          <section className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Discover Better Tools{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                for Creators.
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
              Type any app you live in—social, money, music, notes, AI—and see
              the DOBe Digital Ark alternative designed around your life, art,
              and work.
            </p>
          </section>

          {/* Search bar + examples */}
          <section>
            <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full bg-slate-900/80 px-3 py-2 shadow-[0_0_40px_rgba(59,130,246,0.35)] ring-1 ring-slate-700/80 backdrop-blur">
              <span className="ml-1 text-slate-500">🔍</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                className="flex-1 bg-transparent px-2 py-1 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 focus:outline-none"
                placeholder="Enter your favorite / most used app…"
              />
              <button
                onClick={() => handleSearch()}
                className="whitespace-nowrap rounded-full bg-gradient-to-r from-fuchsia-500 via-sky-500 to-amber-400 px-4 py-1.5 text-xs sm:text-sm font-semibold text-black shadow-lg shadow-fuchsia-500/30 hover:brightness-110"
              >
                Ai Suggest Ark
              </button>
            </div>

            <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs text-slate-400">
              <span className="opacity-70">Try:</span>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => {
                    setQuery(ex);
                    handleSearch(ex);
                  }}
                  className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 hover:border-sky-400 hover:text-sky-200"
                >
                  {ex}
                </button>
              ))}
            </div>
          </section>

          {/* Mapping cards */}
          <section className="grid gap-6 md:grid-cols-[1.1fr_0.6fr_1.1fr] items-center">
            {/* Left: current app */}
            <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 p-[1px] shadow-[0_0_40px_rgba(15,23,42,1)]">
              <div className="rounded-3xl bg-black/80 px-5 py-6 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
                    Current app
                  </p>
                  <div className="inline-flex items-center gap-3 rounded-full bg-slate-900/80 px-3 py-1 ring-1 ring-slate-700/80">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 via-orange-400 to-amber-300 text-xs font-bold text-white shadow-[0_0_30px_rgba(249,115,22,0.7)]">
                      {query ? query.trim()[0]?.toUpperCase() : "A"}
                    </span>
                    <span className="text-sm font-medium">
                      {query.trim() || "Any App"}
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-slate-400">
                    Type the app you’re glued to right now: Instagram, Cash App,
                    FaceTime, Spotify, Notes, AI tools, job boards, and more.
                  </p>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex items-center justify-center">
              <div className="relative inline-flex h-14 w-14 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-500 via-sky-500 to-emerald-400 blur-lg opacity-70" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 ring-2 ring-slate-800">
                  <span className="text-xl">➜</span>
                </div>
              </div>
            </div>

            {/* Right: Ark app */}
            <div className="rounded-3xl border border-sky-500/50 bg-gradient-to-br from-fuchsia-500/30 via-sky-500/30 to-emerald-400/25 p-[1px] shadow-[0_0_60px_rgba(56,189,248,0.9)]">
              <div className="rounded-3xl bg-slate-950/95 px-5 py-6 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-300 mb-2">
                    Ark alternative
                  </p>
                  <div className="inline-flex items-center gap-3 rounded-full bg-slate-900/80 px-3 py-1 ring-1 ring-sky-500/60">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-fuchsia-500 to-emerald-400 text-xs font-bold text-white shadow-[0_0_30px_rgba(59,130,246,0.9)]">
                      {result.arkName[0]}
                    </span>
                    <span className="text-sm font-semibold">
                      {result.arkName}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-slate-100">
                    {result.arkTagline}
                  </p>
                  <p className="mt-2 text-xs text-slate-300">
                    {result.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-slate-900/80 px-3 py-1 text-sky-300 ring-1 ring-sky-500/50">
                    {result.pill}
                  </span>
                  <a
                    href={result.link ?? "https://arcsession.dmndx.live"}
                    className="rounded-full bg-gradient-to-r from-sky-500 via-fuchsia-500 to-amber-400 px-4 py-1.5 font-semibold text-black shadow-lg shadow-sky-500/40 hover:brightness-110"
                  >
                    Start Arc Session
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing / features */}
          <section className="text-center text-xs sm:text-sm text-slate-400 space-y-2">
            <p>
              Why juggle eight different apps when one ecosystem connects them
              into a single OS for your life, art, money, and work?
            </p>
            <p>
              <span className="font-semibold text-slate-100">
                $11 / month · Creator &amp; Founder Access
              </span>{" "}
              — Conversion OS, DMNDX Studio Tools, Sense, H2EAT, ArcSession,
              EnterTime, Poets Park, and new modules as the Ark expands.
            </p>
          </section>
        </section>

        {/* Export button & footer links (outside hero for printing control) */}
        <section className="flex flex-col items-center gap-3 text-xs text-slate-500">
          <button
            onClick={handleDownloadPoster}
            className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-1.5 text-xs text-slate-100 hover:border-sky-400 hover:text-sky-200"
          >
            Download high-res poster PNG
          </button>
          <div className="space-x-4">
            <a href="https://dmndx.live" className="hover:text-slate-300">
              DMNDX Live
            </a>
            <a
              href="https://sense.dmndx.live"
              className="hover:text-slate-300"
            >
              Sense
            </a>
            <a href="https://poetspark.live" className="hover:text-slate-300">
              Poets Park
            </a>
            <a
              href="https://arcsession.dmndx.live"
              className="hover:text-slate-300"
            >
              ArcSession
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
