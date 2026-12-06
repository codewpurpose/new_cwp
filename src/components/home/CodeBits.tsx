/** Decorative code-editor details: the main site's own twist on the events look. */

const GUTTER_LINES = 18;

/** Line numbers down the left margin of a hero, like an editor's gutter. Wide screens only. */
export function CodeGutter({ lines = GUTTER_LINES }: { readonly lines?: number }) {
  return (
    <ol aria-hidden="true" className="home-gutter absolute bottom-0 left-3 top-0 hidden flex-col justify-between py-10 xl:flex">
      {Array.from({ length: lines }, (_, index) => (
        <li key={index}>{String(index + 1).padStart(2, "0")}</li>
      ))}
    </ol>
  );
}

/** A tiny terminal window with one command and a blinking cursor. */
export function TerminalPrompt({ command, className = "" }: { readonly command: string; readonly className?: string }) {
  return (
    <div aria-hidden="true" className={`home-terminal ${className}`}>
      <span className="home-terminal-bar">
        <i />
        <i />
        <i />
      </span>
      <span className="home-terminal-line">
        <b>$</b> {command}
        <span className="home-terminal-caret" />
      </span>
    </div>
  );
}
