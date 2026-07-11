export default function Footer() {
  return (
    <footer className="border-t hud-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="OMEN radar emblem"
            className="h-8 w-8 mix-blend-screen"
          />
          <span className="font-mono text-sm tracking-widest2 text-bone">
            OMEN
          </span>
        </a>

        <p className="font-mono text-xs text-sage">See it before it happens.</p>

        <a
          href="https://x.com/omenterminal"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-sage transition-colors hover:text-omen"
        >
          @omenterminal ↗
        </a>

        <p className="max-w-md text-[11px] leading-relaxed text-moss">
          OMEN is an independent project. Not affiliated with Robinhood or
          Virtuals. Not financial advice.
        </p>
      </div>
    </footer>
  );
}
