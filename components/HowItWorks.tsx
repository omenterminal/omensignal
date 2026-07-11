import Reveal from "./Reveal";

/* A real sequence — numbering carries meaning here. */
const STEPS = [
  {
    n: "01",
    cmd: "scan",
    copy: "X, Farcaster, Telegram, on-chain wallet flows. Continuously, around the clock.",
  },
  {
    n: "02",
    cmd: "detect",
    copy: "Rising narratives and sentiment shifts, scored by momentum against the noise floor.",
  },
  {
    n: "03",
    cmd: "signal",
    copy: "Surfaced to you the moment they clear the threshold. Early — that's the whole point.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="border-y hud-line bg-panel/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <Reveal>
          <div className="reveal mb-12 text-center sm:mb-16">
            <p className="mb-3 font-mono text-[10px] tracking-widest2 text-omen sm:text-xs">
              ◢ HOW IT WORKS
            </p>
            <h2
              id="how-heading"
              className="font-mono text-2xl font-bold tracking-tight text-bone sm:text-4xl"
            >
              Three moves. In order.
            </h2>
          </div>
        </Reveal>

        <Reveal className="mx-auto max-w-2xl">
          <ol className="reveal space-y-px overflow-hidden rounded-lg border hud-line font-mono">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                className="reveal grid grid-cols-[auto_1fr] gap-4 bg-void/60 p-5 sm:grid-cols-[auto_auto_1fr] sm:items-baseline sm:gap-6 sm:p-6"
                style={{ "--reveal-delay": `${i * 0.15}s` } as React.CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="text-2xl font-bold text-omen/80 sm:text-3xl"
                >
                  {s.n}
                </span>
                <div className="sm:contents">
                  <span className="block text-sm text-omen">
                    <span aria-hidden="true" className="text-moss">
                      ${" "}
                    </span>
                    omen --{s.cmd}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-sage sm:mt-0 sm:text-sm">
                    {s.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
