"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface ReadmeTab {
  /** The file name shown on the tab, e.g. "mission.md". */
  readonly label: string;
  readonly panel: ReactNode;
}

/** Arrow keys move along the tabs; Home and End jump to the ends. */
function nextIndex(key: string, active: number, count: number): number | null {
  if (key === "ArrowRight") return (active + 1) % count;
  if (key === "ArrowLeft") return (active - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/**
 * The editor tab bar on the About hero (WAI-ARIA tabs pattern): click a file,
 * or use the arrow keys, to open it. All panels share one grid cell, so the
 * window keeps the height of the longest file and nothing below it jumps.
 */
export function ReadmeTabs({
  tabs,
  gutter,
  panelClassName = "",
}: {
  readonly tabs: readonly ReadmeTab[];
  /** Drawn beside the panels, e.g. the editor's line numbers. */
  readonly gutter?: ReactNode;
  readonly panelClassName?: string;
}) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = nextIndex(event.key, active, tabs.length);
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label="About CodeWithPurpose" className="hero-window-tabs" onKeyDown={onKeyDown}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${baseId}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={index === active ? "is-active" : ""}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex">
        {gutter}
        <div className="grid min-w-0 flex-1">
          {tabs.map((tab, index) => {
            const isActive = index === active;
            return (
              <div
                key={tab.label}
                role="tabpanel"
                id={`${baseId}-panel-${index}`}
                aria-labelledby={`${baseId}-tab-${index}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={`hero-tab-panel [grid-area:1/1] ${isActive ? "is-active" : "invisible"} ${panelClassName}`}
              >
                {tab.panel}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
