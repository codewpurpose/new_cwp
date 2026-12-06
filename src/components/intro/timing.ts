/** The first-visit entrance on the home page: a short 3D loader film, then a slanted wipe. */
export type IntroPhase = "loading" | "wipe" | "done";

export const INTRO_TIMING = { loading: 2200, wipe: 1100 } as const;
export const INTRO_SEEN_KEY = "cwp-intro-seen";
/** Set on <html> before first paint by the inline script in the root layout. */
export const INTRO_ATTR = "data-intro";

/**
 * Runs in <head> before the page paints: decides whether this visit plays the intro, and if so
 * marks <html> so CSS shows the night cover and holds the headline. Plays only on the home page:
 * anyone who lands on an inner page came from a link and wants that page straight away. Also
 * skipped under reduced motion and on later visits in the same tab.
 */
export const INTRO_BOOT_SCRIPT = `(function(){try{
var p=location.pathname;
if(p!=="/")return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem("${INTRO_SEEN_KEY}")==="1")return;
document.documentElement.setAttribute("${INTRO_ATTR}","loading");
}catch(e){}})();`;
