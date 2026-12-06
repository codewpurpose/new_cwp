"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePythonRunner } from "@/components/playground/usePythonRunner";

/** The line visitors edit, and the two lines that use it. */
const DEFAULT_LINE = 'name = "Ada"';
const REST = ['print("Hi, " + name + "!")', 'print(len(name), "letters")'] as const;
/** What Python prints for the default line, so the card is complete before Python has loaded. */
const DEFAULT_OUTPUT = "Hi, Ada!\n3 letters";
/** A line that fails on purpose: a number can't be joined to text with +. */
const BROKEN_LINE = "name = 42";
/** Wait for a pause in typing before running again. */
const RUN_DELAY_MS = 500;

const program = (line: string) => [line, ...REST].join("\n");

/**
 * A three-line Python program on the home page. Line 1 is editable. The first
 * run starts real Python in the browser (the playground's worker, downloaded
 * only then); after that every edit runs again on its own.
 */
export function PythonDemo() {
  const inputId = useId();
  const [line, setLine] = useState(DEFAULT_LINE);
  const [hasRun, setHasRun] = useState(false);
  const runner = usePythonRunner();
  const inputRef = useRef<HTMLInputElement>(null);
  /** The program last sent to Python, so a finished boot or a re-render never runs it twice. */
  const lastRun = useRef("");
  const { run, engine } = runner;

  const execute = (code: string) => {
    lastRun.current = code;
    setHasRun(true);
    run(code);
  };

  useEffect(() => {
    const code = program(line);
    if (!hasRun || engine !== "ready" || code === lastRun.current) return;
    const timer = window.setTimeout(() => {
      lastRun.current = code;
      run(code);
    }, RUN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [line, hasRun, engine, run]);

  const runNow = () => execute(program(line));

  const setAndRun = (next: string) => {
    setLine(next);
    execute(program(next));
  };

  const isBusy = runner.status === "booting" || runner.status === "packages" || runner.status === "running";
  const printed = runner.output.filter((chunk) => chunk.stream === "out").map((chunk) => chunk.text).join("");
  const showDefault = !hasRun;

  return (
    <div className="home-pydemo home-tile">
      <div className="home-pydemo-bar">
        <span aria-hidden="true" className="home-pydemo-dots">
          <i />
          <i />
          <i />
        </span>
        <span>hello.py</span>
        <button type="button" onClick={runNow} disabled={isBusy} className="home-pydemo-run">
          <span aria-hidden="true">▶</span> {isBusy && runner.status !== "running" ? "Starting…" : "Run"}
        </button>
      </div>

      <div className="home-pydemo-code">
        <label htmlFor={inputId} className="sr-only">
          Line 1 of the program. Change it, then press Run.
        </label>
        <div className="home-pydemo-line is-editable">
          <span aria-hidden="true">1</span>
          <input
            ref={inputRef}
            id={inputId}
            value={line}
            onChange={(event) => setLine(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") runNow();
            }}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="home-pydemo-input"
          />
          <em aria-hidden="true" className="home-pydemo-hint">
            ← edit me
          </em>
        </div>
        {REST.map((code, index) => (
          <div key={code} className="home-pydemo-line" aria-hidden="true">
            <span>{index + 2}</span>
            <code>{code}</code>
          </div>
        ))}
      </div>

      <div className="home-pydemo-out" aria-live="polite">
        <p className="home-pydemo-out-label">output</p>
        {showDefault && <pre>{DEFAULT_OUTPUT}</pre>}
        {!showDefault && isBusy && !printed && <p className="home-pydemo-note">{runner.statusText}</p>}
        {!showDefault && printed && <pre>{printed}</pre>}
        {!showDefault && runner.error && (
          <div className="home-pydemo-error">
            <p>
              <b>{runner.error.type}</b>: {runner.error.message}
            </p>
            {runner.error.hint && <p className="home-pydemo-note">{runner.error.hint}</p>}
          </div>
        )}
        {!showDefault && runner.status === "unavailable" && <p className="home-pydemo-note">{runner.statusText}</p>}
      </div>

      <div className="home-pydemo-try">
        <button
          type="button"
          onClick={() => {
            const input = inputRef.current;
            if (!input) return;
            input.focus();
            // Select just the text between the quotes, ready to type over.
            const start = line.indexOf('"') + 1;
            const end = line.lastIndexOf('"');
            if (start > 0 && end >= start) input.setSelectionRange(start, end);
          }}
        >
          Use your name
        </button>
        <button type="button" onClick={() => setAndRun(BROKEN_LINE)}>
          Break it on purpose
        </button>
        <button type="button" onClick={() => setAndRun(DEFAULT_LINE)}>
          Reset
        </button>
      </div>
    </div>
  );
}
