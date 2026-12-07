"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { HackathonKeys } from "@/components/home/hackathon/HackathonKeys";
import { KodaClip } from "@/components/koda/KodaClip";
import { SocialPills } from "@/components/SocialLinks";
import { INTRO_ATTR } from "@/components/intro/timing";
import { EVENTS_HREF, HACKATHON_HREF } from "@/lib/links";

/** Once per visit (browser tab session). Bump the suffix to show it again to everyone, e.g. when the date is set. */
const SEEN_KEY = "cwp-hackathon-modal-v2";
/** A beat after the page (or the home intro film) has settled. */
const SHOW_AFTER_MS = 1200;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Pages where it would get in the way: the hackathon page itself and the lesson reader. */
function isQuietPath(pathname: string): boolean {
  return pathname.startsWith("/hackathon") || /^\/learn\/[^/]+\/[^/]+/.test(pathname);
}

function wasSeen(): boolean {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSeen(): void {
  try {
    window.sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage blocked: it may show once more on the next page.
  }
}

/** Resolves once the first-visit intro film (if any) has finished, so the pop-up never covers it. */
function whenIntroDone(callback: () => void): () => void {
  const root = document.documentElement;
  if (!root.hasAttribute(INTRO_ATTR)) {
    callback();
    return () => undefined;
  }
  const observer = new MutationObserver(() => {
    if (root.hasAttribute(INTRO_ATTR)) return;
    observer.disconnect();
    callback();
  });
  observer.observe(root, { attributes: true, attributeFilter: [INTRO_ATTR] });
  return () => observer.disconnect();
}

/**
 * The hackathon announcement: a pop-up when someone opens the site, once per
 * visit. Koda waves from one side, the Three.js keycaps spell out the facts on
 * the other. No date anywhere: it hasn't been picked.
 */
export function HackathonPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isQuiet = isQuietPath(pathname);

  useEffect(() => {
    if (isQuiet || wasSeen()) return undefined;
    let timer = 0;
    const stopWaiting = whenIntroDone(() => {
      timer = window.setTimeout(() => {
        rememberSeen();
        setIsOpen(true);
      }, SHOW_AFTER_MS);
    });
    return () => {
      stopWaiting();
      window.clearTimeout(timer);
    };
  }, [isQuiet]);

  return <AnimatePresence>{isOpen && !isQuiet && <HackathonDialog onClose={() => setIsOpen(false)} />}</AnimatePresence>;
}

function HackathonDialog({ onClose }: { readonly onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    root.classList.add("home-modal-open");
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      // Keep Tab inside the dialog while it is open.
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.classList.remove("home-modal-open");
      returnTo?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" aria-label="Close hackathon announcement" tabIndex={-1} onClick={onClose} className="hack-modal-backdrop" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hack-modal-title"
        aria-describedby="hack-modal-text"
        className="hack-modal"
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close hackathon announcement" className="hack-modal-close">
          <X aria-hidden="true" className="size-5" />
        </button>

        <div className="hack-modal-koda">
          <KodaClip name="wave" isEager className="hack-modal-koda-clip" />
          <p className="hack-modal-bubble">
            Psst! It&apos;s me, Koda. We&apos;re hosting our <b>first hackathon</b>!
          </p>
        </div>

        <div className="home-dark hack-modal-body">
          <p className="home-label">coming soon · date to be announced</p>
          <h2 id="hack-modal-title" className="home-title mt-3 text-[clamp(2rem,6vw,3.4rem)] leading-[0.92]">
            Our first <em>hackathon</em>
          </h2>
          <HackathonKeys className="is-compact mt-4" />
          <p id="hack-modal-text" className="mt-4 text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">
            Free, 3 days, online on our Discord. Ages 13+, solo or in a team of up to 3, any language. Beginners welcome.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={EVENTS_HREF} target="_blank" rel="noreferrer" onClick={onClose} className="home-btn home-btn-fill">
              Visit the events site <span aria-hidden="true">↗</span>
            </a>
            <Link href={HACKATHON_HREF} onClick={onClose} className="home-btn home-btn-outline">
              Hackathon details
            </Link>
          </div>
          <p className="mt-6 font-[family-name:var(--font-home-mono)] text-xs uppercase tracking-wide text-[var(--home-ink-quiet)]">
            Follow us to hear the date first
          </p>
          <SocialPills className="mt-2" />
        </div>
      </motion.div>
    </motion.div>
  );
}
