export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-14 pt-20 text-center sm:px-6"
    >
      {/* Ambient particle grid, masked to the center */}
      <div
        aria-hidden="true"
        className="bg-dotgrid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)]"
      />

      {/* Radar emblem: the signal spike rising from ripple rings.
          Kept in normal flow with NO transform/z-index so mix-blend-screen
          can blend against the page and sink the image's black field. */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-20 w-[min(82vw,58svh,540px)] sm:-mb-28"
      >
        <div className="hero-ripple absolute inset-0 rounded-full border border-omen/40" />
        <div className="hero-ripple-2 absolute inset-0 rounded-full border border-omen/25" />
        <img
          src="/logo.png"
          alt=""
          className="hero-radar w-full mix-blend-screen [filter:contrast(1.18)_brightness(1.04)]"
        />
      </div>

      {/* Copy overlaps the emblem's lower rings */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <p
          className="anim-rise mb-6 rounded-sm border border-omen/30 bg-void/60 px-3 py-1 font-mono text-[10px] tracking-widest2 text-omen sm:text-xs"
          style={{ "--rise-delay": "0.2s" } as React.CSSProperties}
        >
          ◢ EARLY ACCESS — COMING SOON
        </p>

        <h1
          className="anim-rise font-mono text-4xl font-bold leading-tight tracking-tight text-bone [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] sm:text-6xl"
          style={{ "--rise-delay": "0.35s" } as React.CSSProperties}
        >
          See it before
          <br />
          it happens.
        </h1>

        {/* Waveform accent — echoes the wordmark's pulse line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 24"
          className="anim-rise mt-5 h-5 w-56 text-omen"
          style={{ "--rise-delay": "0.5s" } as React.CSSProperties}
        >
          <path
            className="ecg-path"
            d="M0 12 H88 l6 -7 8 14 7 -16 8 18 6 -9 H240"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <p
          className="anim-rise mt-5 max-w-md text-balance text-sm leading-relaxed text-sage sm:text-base"
          style={{ "--rise-delay": "0.6s" } as React.CSSProperties}
        >
          On-chain narrative &amp; sentiment intelligence. OMEN reads the
          market before the crowd does.
        </p>

        <div
          className="anim-rise mt-8 flex flex-col items-center gap-3 sm:flex-row"
          style={{ "--rise-delay": "0.75s" } as React.CSSProperties}
        >
          <a
            href="#early-access"
            className="rounded-sm bg-omen px-7 py-3 font-mono text-sm font-medium text-void transition-shadow hover:shadow-glow"
          >
            Join early access
          </a>
          <a
            href="https://x.com/omenterminal"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-moss/50 px-7 py-3 font-mono text-sm text-bone transition-colors hover:border-omen/60 hover:text-omen"
          >
            Follow on X ↗
          </a>
        </div>
      </div>
    </section>
  );
}
