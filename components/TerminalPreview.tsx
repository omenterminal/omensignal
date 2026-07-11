import Reveal from "./Reveal";

/* Illustrative momentum only — values are examples, not live data. */
const NARRATIVES = [
  { name: "robinhood chain", momentum: 18.4, fill: 86, rising: true },
  { name: "ai agents", momentum: 11.2, fill: 71, rising: true },
  { name: "restaking", momentum: 6.8, fill: 55, rising: true },
  { name: "rwa", momentum: -2.3, fill: 38, rising: false },
  { name: "defai", momentum: -4.6, fill: 29, rising: false },
];

const SIGNALS = [
  { t: "14:02:11", line: "◢ signal — 'robinhood chain' breaking out" },
  { t: "13:47:52", line: "◢ shift — 'ai agents' sentiment turning positive" },
  { t: "13:21:08", line: "◢ watch — 'restaking' chatter rising on farcaster" },
];

/* Non-functional left-rail icons: radar, feed, settings */
function RailIcon({ d, active = false }: { d: string; active?: boolean }) {
  return (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-sm border ${
        active
          ? "border-omen/40 text-omen shadow-glow-sm"
          : "border-transparent text-moss/70"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d={d} />
      </svg>
    </span>
  );
}

export default function TerminalPreview() {
  return (
    <section
      aria-labelledby="preview-heading"
      className="relative mx-auto max-w-6xl overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
    >
      <Reveal>
        <div className="reveal mb-10 text-center sm:mb-14">
          <p className="mb-3 font-mono text-[10px] tracking-widest2 text-omen sm:text-xs">
            ◢ A LOOK INSIDE
          </p>
          <h2
            id="preview-heading"
            className="font-mono text-2xl font-bold tracking-tight text-bone sm:text-4xl"
          >
            The OMEN Terminal
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-sage">
            Narratives, ranked by momentum. Signal, without the scroll.
          </p>
        </div>
      </Reveal>

      <Reveal>
        {/* Angled floating card with a soft neon underglow */}
        <div className="reveal [perspective:1600px]" style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}>
          <div className="group relative mx-auto max-w-4xl transition-transform duration-700 [transform:rotateX(4deg)] hover:[transform:rotateX(0deg)]">
            {/* Underglow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-3xl bg-omen/[0.06] blur-3xl"
            />

            <div className="relative overflow-hidden rounded-lg border hud-line bg-panel shadow-glow-lg">
              {/* PREVIEW tag — this is an illustration, not the live product */}
              <span className="absolute right-3 top-3 z-10 rounded-sm border border-omen/30 px-1.5 py-0.5 font-mono text-[9px] tracking-widest2 text-omen">
                PREVIEW
              </span>

              <div className="grid grid-cols-[44px_1fr] sm:grid-cols-[52px_1fr]">
                {/* Left rail — decorative nav */}
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center gap-2 border-r hud-line py-3"
                >
                  <RailIcon
                    active
                    d="M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l6-6"
                  />
                  <RailIcon d="M4 6h16 M4 12h16 M4 18h10" />
                  <RailIcon d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3" />
                </div>

                <div>
                  {/* Terminal header */}
                  <div className="flex items-center justify-between border-b hud-line px-4 py-3">
                    <span className="font-mono text-xs tracking-widest2 text-bone">
                      OMEN TERMINAL
                    </span>
                    <span className="mr-16 flex items-center gap-1.5 font-mono text-[10px] text-moss">
                      <span className="live-dot h-1.5 w-1.5 rounded-full bg-omen shadow-glow-sm" />
                      live
                    </span>
                  </div>

                  <div className="grid gap-px md:grid-cols-[1.6fr_1fr]">
                    {/* Trending narratives */}
                    <div className="p-4 sm:p-5">
                      <h3 className="mb-4 font-mono text-[10px] tracking-widest2 text-moss">
                        TRENDING NARRATIVES
                      </h3>
                      <ul className="space-y-3.5">
                        {NARRATIVES.map((n, i) => (
                          <li
                            key={n.name}
                            className="grid grid-cols-[minmax(80px,120px)_1fr_max-content] items-center gap-3 sm:gap-4"
                          >
                            <span
                              className={`truncate font-mono text-xs ${
                                n.rising ? "text-bone" : "text-moss/80"
                              }`}
                            >
                              {n.name}
                            </span>
                            <span className="h-1 overflow-hidden rounded-full bg-bone/5">
                              <span
                                className={`momentum-fill block h-full rounded-full ${
                                  n.rising
                                    ? "bg-omen shadow-glow-sm"
                                    : "bg-moss/50"
                                }`}
                                style={
                                  {
                                    "--fill": `${n.fill}%`,
                                    "--fill-delay": `${0.3 + i * 0.12}s`,
                                  } as React.CSSProperties
                                }
                              />
                            </span>
                            <span
                              className={`whitespace-nowrap text-right font-mono text-xs tabular-nums ${
                                n.rising ? "text-omen" : "text-moss/70"
                              }`}
                            >
                              {n.rising ? "▲" : "▼"}{" "}
                              {Math.abs(n.momentum).toFixed(1)}%
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Signal feed + ambient radar */}
                    <div className="relative border-t hud-line p-4 sm:p-5 md:border-l md:border-t-0">
                      <h3 className="mb-4 font-mono text-[10px] tracking-widest2 text-moss">
                        SIGNAL FEED
                      </h3>
                      <ul className="space-y-3">
                        {SIGNALS.map((s) => (
                          <li
                            key={s.t}
                            className="font-mono text-[10px] leading-relaxed text-moss sm:text-[11px]"
                          >
                            <span className="text-moss/60">{s.t}</span>{" "}
                            <span className="text-bone/70">{s.line}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Ambient radar: concentric rings + rotating sweep */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 right-3 h-20 w-20 opacity-50"
                      >
                        <div className="absolute inset-0 rounded-full border border-omen/20" />
                        <div className="absolute inset-3 rounded-full border border-omen/15" />
                        <div className="absolute inset-6 rounded-full border border-omen/10" />
                        <div className="radar-sweep absolute inset-0 rounded-full [background:conic-gradient(from_0deg,rgba(191,255,0,0.35),transparent_70deg)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <p className="reveal mt-8 text-center font-mono text-[10px] text-moss/70" style={{ "--reveal-delay": "0.3s" } as React.CSSProperties}>
          Illustrative preview. Momentum values are examples, not live data.
        </p>
      </Reveal>
    </section>
  );
}
