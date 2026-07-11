"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const EVM_ADDRESS = /^0x[0-9a-fA-F]{40}$/;

type Status = "idle" | "loading" | "success" | "error";

export default function EarlyAccessForm() {
  const [email, setEmail] = useState("");
  const [wallet, setWallet] = useState("");
  const [walletHint, setWalletHint] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Gentle, non-blocking: hint on blur if it doesn't look like an EVM address
  function checkWallet(value: string) {
    setWalletHint(value.trim() !== "" && !EVM_ADDRESS.test(value.trim()));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          walletAddress: wallet.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error ?? "Something went sideways. Your entry was not saved.",
        );
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went sideways. Your entry was not saved.",
      );
    }
  }

  return (
    <section
      id="early-access"
      aria-labelledby="access-heading"
      className="relative mx-auto max-w-6xl scroll-mt-14 px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Faint particle grid behind the conversion moment */}
      <div
        aria-hidden="true"
        className="bg-dotgrid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_50%_70%_at_50%_50%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-xl">
        <Reveal>
          <div className="reveal mb-10 text-center">
            <p className="mb-3 font-mono text-[10px] tracking-widest2 text-omen sm:text-xs">
              ◢ EARLY ACCESS
            </p>
            <h2
              id="access-heading"
              className="font-mono text-2xl font-bold tracking-tight text-bone sm:text-4xl"
            >
              Get in before the crowd.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sage">
              Leave your email. Add a wallet address if you want it linked to
              your spot. That&apos;s it.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="reveal rounded-lg border hud-line bg-panel p-6 sm:p-8">
            {status === "success" ? (
              <div role="status" className="py-6 text-center font-mono">
                <p className="text-lg text-omen">◢ Signal received.</p>
                <p className="mt-2 text-sm text-sage">
                  You&apos;re on the list. We&apos;ll ping you when the
                  terminal opens — watch{" "}
                  <a
                    href="https://x.com/omenterminal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone underline decoration-omen/50 underline-offset-4 hover:text-omen"
                  >
                    @omenterminal
                  </a>{" "}
                  meanwhile.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false}>
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-mono text-xs text-bone"
                    >
                      Email{" "}
                      <span aria-hidden="true" className="text-omen">
                        *
                      </span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-sm border hud-line bg-void px-3 py-3 font-mono text-sm text-bone placeholder:text-moss/60 focus:border-omen/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wallet"
                      className="mb-1.5 block font-mono text-xs text-bone"
                    >
                      Wallet address{" "}
                      <span className="text-moss">(optional)</span>
                    </label>
                    <input
                      id="wallet"
                      name="wallet"
                      type="text"
                      inputMode="text"
                      spellCheck={false}
                      placeholder="0x…"
                      value={wallet}
                      aria-describedby="wallet-hint"
                      onChange={(e) => {
                        setWallet(e.target.value);
                        if (walletHint) checkWallet(e.target.value);
                      }}
                      onBlur={(e) => checkWallet(e.target.value)}
                      className="w-full rounded-sm border hud-line bg-void px-3 py-3 font-mono text-sm text-bone placeholder:text-moss/60 focus:border-omen/50"
                    />
                    <p
                      id="wallet-hint"
                      className={`mt-1.5 font-mono text-[11px] leading-relaxed ${
                        walletHint ? "text-omen/90" : "text-moss"
                      }`}
                    >
                      {walletHint
                        ? "That doesn't look like an EVM address (0x + 40 hex characters). You can still submit."
                        : "Paste an EVM address. We never ask you to connect a wallet."}
                    </p>
                  </div>
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="mt-4 rounded-sm border border-red-400/40 bg-red-950/30 px-3 py-2 font-mono text-xs leading-relaxed text-red-300"
                  >
                    ◢ {errorMsg} Check your details and try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-6 w-full cursor-pointer rounded-sm bg-omen px-7 py-3.5 font-mono text-sm font-medium text-void transition-shadow hover:shadow-glow disabled:cursor-wait disabled:opacity-60"
                >
                  {status === "loading"
                    ? "Transmitting…"
                    : "Request early access"}
                </button>
              </form>
            )}
          </div>

          <p className="reveal mt-4 text-center font-mono text-[11px] leading-relaxed text-sage" style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}>
            We only store what you paste. We never request transactions or
            access to your funds.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
