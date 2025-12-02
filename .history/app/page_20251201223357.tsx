"use client";

import { useMemo, useState } from "react";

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
    link: "https://dmndx.live"
  },
  ig: {
    arkName: "DMNDX Live",
    arkTagline: "Long-form creative storytelling for artists.",
    description:
      "Your visual identity, but treated like art. Episodes, premieres, and DOBe Movie instead of disposable clips.",
    pill: "IG → DMNDX Live"
  },
  notes: {
    arkName: "Vision Board",
    arkTagline: "Your life as a visual universe.",
    description:
      "Take scattered notes and turn them into a scrollable, living storyboard of goals, scenes, and milestones.",
    pill: "Notes → Vision Board"
  },
  "apple notes": {
    arkName: "Vision Board",
    arkTagline: "Your life as a visual universe.",
    description:
      "A dedicated space where your ideas live in scenes, not bullet points.",
    pill: "Notes → Vision Board"
  },
  calendar: {
    arkName: "Times Dashboard",
    arkTagline: "Time, energy, and output – all mapped.",
    description:
      "Not just dates and dots. Times Dashboard shows how your time flows across projects, sessions, and seasons.",
    pill: "Calendar → Times Dashboard"
  },
  spotify: {
    arkName: "Sense",
    arkTagline: "Music identity, royalties, and soundwaves.",
    description:
      "Upload, fingerprint, and track your sound across Sense. It’s Spotify plus creator analytics and soundwave dashboards.",
    pill: "Spotify → Sense"
  },
  soundcloud: {
    arkName: "Sense",
    arkTagline: "Next-gen distribution and sound identity.",
    description:
      "All your sounds and live sets inside an AI-aware distribution system built for the DOBe Ark.",
    pill: "SoundCloud → Sense"
  },
  myfitnesspal: {
    arkName: "H2EAT",
    arkTagline: "Lifestyle and molecular nutrition OS.",
    description:
      "Not just calories. H2EAT uses Cast Iron Logic to map food, mood, seasons, and performance into one daily system.",
    pill: "MyFitnessPal → H2EAT"
  },
  notion: {
    arkName: "ArcSession",
    arkTagline: "Control room for your whole ecosystem.",
    description:
      "Projects, apps, and sessions wired together. ArcSession is where you manage the full Digital Ark from one interface.",
    pill: "Notion → ArcSession"
  },
  "google docs": {
    arkName: "ArcSession",
    arkTagline: "Projects, docs, and systems in one OS.",
    description:
      "Replace scattered folders with a unified Ark session for each idea or venture.",
    pill: "Docs → ArcSession"
  },
  salesforce: {
    arkName: "Conversion OS",
    arkTagline: "Pitch tracking and AI conversion insights.",
    description:
      "Track who you pitched, what you said, and which approach actually converts – built for founders and deal-makers.",
    pill: "CRM → Conversion OS"
  },
  hubspot: {
    arkName: "Conversion OS",
    arkTagline: "Personal CRM for your pitches.",
    description:
      "Your daily pitch log and deal memory, tuned by AI to increase your close rate over time.",
    pill: "CRM → Conversion OS"
  },
  tiktok: {
    arkName: "DOBe Movie / Vision Sense",
    arkTagline: "Long-form story of your life.",
    description:
      "Short-form is a clip. Vision Sense is your storyline – DOBe Movie episodes, documentaries, tour logs, and life arcs.",
    pill: "TikTok → DOBe Movie"
  },
  youtube: {
    arkName: "DMNDX Cinema",
    arkTagline: "Curated cinematic home for your work.",
    description:
      "Your films, live shows, and long-form content framed as cinema, not just uploads.",
    pill: "YouTube → DMNDX Cinema"
  },
  "uber eats": {
    arkName: "H2EAT Delivery",
    arkTagline: "Cuisine, grocery, and meal kits tied to your lifestyle OS.",
    description:
      "Not random orders – deliveries that plug into your nutrition model and daily plan.",
    pill: "Food Apps → H2EAT Delivery"
  },
  doordash: {
    arkName: "H2EAT Delivery",
    arkTagline: "Cuisine mapped to your nutrition blueprint.",
    description:
      "Order in a way that still respects your H2EAT profile and Cast Iron Logic.",
    pill: "Food Apps → H2EAT Delivery"
  }
};

const FALLBACK_APP: ArkApp = {
  arkName: "ArcSession",
  arkTagline: "Your personal control room in the Digital Ark.",
  description:
    "We didn’t recognize that app yet, but ArcSession is where new tools, modules, and replacements connect into one OS. You can still start a session and map your stack.",
  pill: "Discover your Ark stack",
  link: "https://arcsession.dmndx.live"
};

const EXAMPLES = [
  "Instagram",
  "Notes",
  "Calendar",
  "Spotify",
  "MyFitnessPal",
  "Notion",
  "Salesforce",
  "TikTok"
];

function normalize(text: string) {
  return text.toLowerCase().trim();
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const result = useMemo<ArkApp>(() => {
    if (!activeKey) return FALLBACK_APP;
    return APP_MAP[activeKey] ?? FALLBACK_APP;
  }, [activeKey]);

  function handleSearch(input?: string) {
    const raw = (input ?? query).trim();
    if (!raw) {
      setActiveKey(null);
      return;
    }
    const key = normalize(raw);
    if (APP_MAP[key]) {
      setActiveKey(key);
      return;
    }
    const match = Object.keys(APP_MAP).find((k) => key.includes(k));
    setActiveKey(match ?? null);
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl py-10">
        <section className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            Discover Better Tools{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              for Creators.
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            The Digital Ark brings smarter, connected alternatives to the apps
            you use every day. Type any app you love and see its ADOB Ark
            counterpart.
          </p>
        </section>

        <section className="mb-8">
          <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full bg-slate-900/80 px-3 py-2 shadow-[0_0_40px_rgba(59,130,246,0.35)] ring-1 ring-slate-700/80 backdrop-blur">
            <span className="ml-1 text-slate-500">🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSearch();
                }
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
            {EXAMPLES.map((example) => (
              <button
                key={example}
                onClick={() => {
                  setQuery(example);
                  handleSearch(example);
                }}
                className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 hover:border-sky-400 hover:text-sky-200"
              >
                {example}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr_0.6fr_1.1fr] items-center">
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
                  Type any app you currently live in – social, music, notes,
                  fitness, CRM, or anything else. We&apos;ll show you the Ark
                  version.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative inline-flex h-14 w-14 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-fuchsia-500 via-sky-500 to-emerald-400 blur-lg opacity-70" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 ring-2 ring-slate-800">
                <span className="text-xl">➜</span>
              </div>
            </div>
          </div>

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

        <section className="mt-10 text-center text-xs sm:text-sm text-slate-400 space-y-1">
          <p>
            Why juggle eight different apps when one ecosystem connects them into
            a single OS for your life, art, and business?
          </p>
          <p>
            <span className="font-semibold text-slate-100">
              $11 / month · Creator &amp; Founder access
            </span>{" "}
            — Conversion OS, DMNDX Studio Tools, Sense, H2EAT, ArcSession,
            and new modules as the Ark expands.
          </p>
        </section>
      </div>
    </main>
  );
}
