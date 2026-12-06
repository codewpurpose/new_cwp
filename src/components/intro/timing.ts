/** The first-visit entrance on the home page: a short 3D loader film, then a slanted wipe. */
export type IntroPhase = "loading" | "wipe" | "done";

/**
 * Milliseconds. The loading phase runs from the film's first frame; scene.ts derives its burst and
 * end from these, so the logo finishes landing (about 2.2s), bursts just before the wipe starts,
 * and stops drawing once the wipe is over.
 */
export const INTRO_TIMING = { loading: 2600, wipe: 1100 } as const;
export const INTRO_SEEN_KEY = "cwp-intro-seen";
/** Set on <html> before first paint by the inline script in the root layout. */
export const INTRO_ATTR = "data-intro";
/** Set on <html> by IntroGate once React has taken the intro over from the boot script. */
export const INTRO_LIVE_ATTR = "data-intro-live";
/**
 * If React has not taken over by then (its code failed or never arrived), the boot script lifts
 * the loading state itself, so the page always scrolls and the headline always rises.
 */
export const INTRO_FALLBACK_MS = 7400;
/** Set on <html> by the boot script on every page: CSS hides text awaiting a JS effect only then. */
export const JS_ATTR = "data-js";

/**
 * Runs in <head> before the page paints: decides whether this visit plays the intro, and if so
 * marks <html> so CSS shows the night cover and holds the headline. Plays only on the home page:
 * anyone who lands on an inner page came from a link and wants that page straight away. Also
 * skipped under reduced motion and on later visits in the same tab. Also arms the fallback that
 * releases the page if IntroGate never starts.
 */
export const INTRO_BOOT_SCRIPT = `(function(){try{
document.documentElement.setAttribute("${JS_ATTR}","");
var p=location.pathname;
if(p!=="/")return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem("${INTRO_SEEN_KEY}")==="1")return;
var r=document.documentElement;
r.setAttribute("${INTRO_ATTR}","loading");
setTimeout(function(){
if(r.getAttribute("${INTRO_ATTR}")==="loading"&&!r.hasAttribute("${INTRO_LIVE_ATTR}")){
r.removeAttribute("${INTRO_ATTR}");
try{sessionStorage.setItem("${INTRO_SEEN_KEY}","1");}catch(e){}
}
},${INTRO_FALLBACK_MS});
}catch(e){}})();`;
