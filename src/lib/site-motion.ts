"use client";

import { useSyncExternalStore } from "react";

/**
 * Pages where students work rather than browse: lessons and the code playground. Site-wide
 * flourishes (page curtain, cursor effects, scroll bar) stay off there.
 */
const TOOL_PAGE = /^\/(learn|playground)(\/|$)/;

export function isToolPage(pathname: string): boolean {
  return TOOL_PAGE.test(pathname);
}

const subscribeNever = () => () => undefined;

/**
 * False on the server and during hydration, true once React runs in the browser. Effects use it
 * to render plain, readable content first, so nothing stays hidden if JavaScript never runs.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
}
