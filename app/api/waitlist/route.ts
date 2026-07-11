import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EVM_ADDRESS = /^0x[0-9a-fA-F]{40}$/;

/**
 * POST /api/waitlist — { email: string, walletAddress?: string }
 *
 * Storage is pluggable via the WAITLIST_ENDPOINT env var (see .env.example):
 * any URL that accepts a JSON POST works — a Supabase REST endpoint, your own
 * DB-backed API, or a form service (Formspree, Basin, …).
 *
 * TODO: connect real storage. Examples:
 *
 *   Supabase (REST): set WAITLIST_ENDPOINT to
 *     https://<project>.supabase.co/rest/v1/waitlist
 *   and add headers below: { apikey: process.env.SUPABASE_ANON_KEY, Prefer: "return=minimal" }
 *
 *   Direct DB: replace the fetch block with an insert via your client
 *   (e.g. drizzle/prisma): await db.insert(waitlist).values(entry)
 *
 * Data is never dropped silently: without an endpoint this route only
 * "succeeds" in development (logged to the server console) and returns
 * 503 in production.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Malformed request — expected JSON." },
      { status: 400 },
    );
  }

  const { email, walletAddress } = (body ?? {}) as {
    email?: unknown;
    walletAddress?: unknown;
  };

  if (typeof email !== "string" || !EMAIL.test(email.trim())) {
    return NextResponse.json(
      { error: "That email doesn't look valid." },
      { status: 400 },
    );
  }

  // Wallet is optional and loosely validated — a non-EVM-looking string is
  // accepted (the UI already hinted), but reject non-strings and absurd sizes.
  if (
    walletAddress !== undefined &&
    (typeof walletAddress !== "string" || walletAddress.length > 128)
  ) {
    return NextResponse.json(
      { error: "Wallet address must be a short piece of text." },
      { status: 400 },
    );
  }

  const entry = {
    email: email.trim().toLowerCase(),
    walletAddress:
      typeof walletAddress === "string" && walletAddress.trim() !== ""
        ? walletAddress.trim()
        : null,
    walletLooksValid:
      typeof walletAddress === "string"
        ? EVM_ADDRESS.test(walletAddress.trim())
        : null,
    joinedAt: new Date().toISOString(),
  };

  const endpoint = process.env.WAITLIST_ENDPOINT;

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      // Dev fallback: keep the flow testable, make the gap loud.
      console.warn(
        "[waitlist] WAITLIST_ENDPOINT not set — entry NOT persisted:",
        entry,
      );
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[waitlist] WAITLIST_ENDPOINT not configured in production");
    return NextResponse.json(
      { error: "The waitlist isn't accepting entries right now." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // TODO: add auth headers your storage needs, e.g.
        // apikey: process.env.SUPABASE_ANON_KEY!,
      },
      body: JSON.stringify(entry),
    });

    if (!res.ok) {
      console.error("[waitlist] storage rejected entry:", res.status);
      return NextResponse.json(
        { error: "The waitlist couldn't save your entry." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("[waitlist] storage unreachable:", err);
    return NextResponse.json(
      { error: "The waitlist couldn't be reached." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
