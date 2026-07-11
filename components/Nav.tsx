export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b hud-line bg-void/80 backdrop-blur-md">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Main"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm tracking-widest2 text-bone"
        >
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="h-7 w-7 mix-blend-screen"
          />
          <span>
            OMEN
            <span className="ml-2 hidden text-[10px] text-moss sm:inline">
              TERMINAL
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href="https://x.com/omenterminal"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden font-mono text-xs text-moss transition-colors hover:text-omen min-[400px]:block"
          >
            @omenterminal
          </a>
          <a
            href="#early-access"
            className="rounded-sm border border-omen/40 px-3 py-2 font-mono text-xs text-omen transition-all hover:border-omen hover:shadow-glow-sm sm:px-4"
          >
            Get early access
          </a>
        </div>
      </nav>
    </header>
  );
}
