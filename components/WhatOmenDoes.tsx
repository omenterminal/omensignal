import Reveal from "./Reveal";

const BLOCKS = [
  {
    title: "Narrative radar",
    copy: "OMEN clusters chatter across X, Farcaster, Telegram and wallet flows into narratives — and flags the ones gaining pull while they're still forming.",
    // radar
    icon: "M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l5.5-5.5",
  },
  {
    title: "Sentiment signal",
    copy: "Thousands of posts, cut into one clear read per narrative: rising, turning, or fading. No doomscrolling required.",
    // waveform
    icon: "M2 12h4l2-6 4 12 3-9 2 3h5",
  },
  {
    title: "Early edge",
    copy: "Narratives move before charts do. OMEN surfaces the shift early — what you do with it stays entirely up to you.",
    // spike rising from rings
    icon: "M4 18c0-2 3.5-3.5 8-3.5s8 1.5 8 3.5 M8.5 17c0-1 1.5-1.8 3.5-1.8s3.5.8 3.5 1.8 M12 15V4 M9.5 7 12 4l2.5 3",
  },
];

export default function WhatOmenDoes() {
  return (
    <section
      aria-labelledby="what-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <Reveal>
        <div className="reveal mb-12 text-center sm:mb-16">
          <p className="mb-3 font-mono text-[10px] tracking-widest2 text-omen sm:text-xs">
            ◢ WHAT OMEN DOES
          </p>
          <h2
            id="what-heading"
            className="font-mono text-2xl font-bold tracking-tight text-bone sm:text-4xl"
          >
            Signal, not noise.
          </h2>
        </div>
      </Reveal>

      <Reveal className="grid gap-4 sm:grid-cols-3 sm:gap-6">
        {BLOCKS.map((b, i) => (
          <article
            key={b.title}
            className="reveal rounded-lg border hud-line bg-panel p-6 transition-colors hover:border-omen/30 sm:p-8"
            style={{ "--reveal-delay": `${i * 0.12}s` } as React.CSSProperties}
          >
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-sm border border-omen/30 text-omen">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={b.icon} />
              </svg>
            </span>
            <h3 className="mb-2 font-mono text-base font-medium text-bone">
              {b.title}
            </h3>
            <p className="text-sm leading-relaxed text-sage">{b.copy}</p>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
