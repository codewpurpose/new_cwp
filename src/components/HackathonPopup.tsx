"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { HACKATHON_HREF } from "@/lib/links";

/** Bump the suffix to show the pop-up again to people who closed it (e.g. once the date is announced). */
const DISMISS_KEY = "cwp-hackathon-popup-v1";
const SHOW_AFTER_MS = 2500;

/** Pages where the pop-up would get in the way: the hackathon page itself and the lesson reader. */
function isQuietPath(pathname: string): boolean {
  return pathname.startsWith("/hackathon") || /^\/learn\/[^/]+\/[^/]+/.test(pathname);
}

function wasDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissed(): void {
  try {
    window.localStorage.setItem(DISMISS_KEY, "1");
  } catch {
    // Storage blocked (private mode): it just shows again next visit.
  }
}

/**
 * A small corner card announcing the first hackathon. No date anywhere: it's not picked yet.
 * Shows once per browser until closed, and never on /hackathon or inside a lesson.
 */
export function HackathonPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isQuiet = isQuietPath(pathname);
  const isVisible = isOpen && !isQuiet;

  useEffect(() => {
    if (isQuiet || wasDismissed()) return undefined;
    const timer = window.setTimeout(() => setIsOpen(true), SHOW_AFTER_MS);
    return () => {
      window.clearTimeout(timer);
      // Leaving for a quiet page closes it, so it waits the full delay again when you come back.
      setIsOpen(false);
    };
  }, [isQuiet]);

  useEffect(() => {
    // Only listen while it's on screen: Escape on a quiet page must not dismiss it unseen.
    if (!isVisible) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // Other dialogs and editors use Escape for their own controls.
      if (event.target instanceof Element && event.target.closest('[role="dialog"], dialog, textarea, input, select, [contenteditable="true"]')) return;
      setIsOpen(false);
      rememberDismissed();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isVisible]);

  function close() {
    setIsOpen(false);
    rememberDismissed();
  }

  if (!isVisible) return null;

  return (
    <aside
      aria-labelledby="hackathon-popup-title"
      className="home-card fixed bottom-4 left-4 right-4 z-50 rounded-xl p-5 shadow-lg sm:right-auto sm:max-w-sm"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close hackathon announcement"
        className="absolute right-2 top-2 rounded-md p-2 text-[var(--home-ink-soft)] hover:bg-black/5 focus-visible:bg-black/5"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
      <p className="font-[family-name:var(--font-home-mono)] text-xs uppercase tracking-wide text-[var(--home-ink-soft)]">
        Date coming soon
      </p>
      <h2 id="hackathon-popup-title" className="mt-1 pr-6 text-lg">
        We&apos;re hosting our first hackathon!
      </h2>
      <p className="mt-2 text-[15px] leading-[1.5] text-[var(--home-ink-soft)]">
        Free, online on Discord, 3 days. Ages 13+, solo or teams of up to 3. Beginners welcome.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={HACKATHON_HREF} onClick={close} className="home-btn home-btn-fill">
          Learn more
        </Link>
        <button type="button" onClick={close} className="home-btn home-btn-outline">
          Not now
        </button>
      </div>
    </aside>
  );
}
