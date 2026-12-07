"use client";

import { useId, useState } from "react";
import { useSubscribe } from "@/components/newsletter/useSubscribe";

/**
 * Newsletter sign-up in the site footer.
 *
 * The primary way in. Koda's popup is the playful one — it only appears for
 * signed-out visitors, and only until they answer it once — which makes it a
 * poor sole entry point for a list we actually want people to join. This one is
 * on every page, for everyone, and stays put.
 */
/** Newsletter sign-up for the night-green footer band; colours are set for that dark background. */
export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const { status, message, subscribe } = useSubscribe();
  const id = useId();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    await subscribe(email);
  };

  return (
    <div>
      <h3 className="mb-3 text-xs opacity-60">Newsletter</h3>

      {status === "done" ? (
        <p className="text-xs leading-relaxed text-[var(--home-ink-soft)] xl:text-sm">
          {message || "You're on the list — check your inbox. 🐨"}
        </p>
      ) : (
        <>
          <p className="mb-3 text-xs leading-relaxed text-[var(--home-ink-soft)]">
            New chapters as we publish them. Free, like everything else here.
          </p>
          <form onSubmit={onSubmit} className="flex flex-col gap-2">
            <label className="sr-only" htmlFor={id}>
              Your email address
            </label>
            <input
              id={id}
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@school.edu"
              autoComplete="email"
              required
              disabled={status === "sending"}
              aria-invalid={status === "error"}
              className="min-h-11 w-full rounded-full border-[0.5px] border-[var(--home-grey-500)] bg-[#fcf4e8] px-3.5 py-2.5 text-sm text-[#15120c] placeholder:text-[rgb(21_18_12/0.62)] focus-visible:outline-2 focus-visible:outline-[var(--home-leaf)] md:text-xs"
            />
            <button
              type="submit"
              disabled={status === "sending" || !email.trim()}
              className="min-h-11 rounded-full bg-[var(--home-leaf)] px-4 py-2.5 text-sm font-semibold text-[var(--home-night)] transition-colors hover:bg-[#fffbf5] disabled:cursor-not-allowed disabled:opacity-50 md:text-xs"
            >
              {status === "sending" ? "Sending…" : "Subscribe"}
            </button>
          </form>
          {status === "error" && (
            <p className="mt-2 text-[11px] leading-snug text-[#ffb4a3]" role="alert">
              {message}
            </p>
          )}
        </>
      )}
    </div>
  );
}
