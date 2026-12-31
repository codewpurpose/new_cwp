import { BinaryField } from "@/components/home/BinaryField";

/** A full-width live field of 0s and 1s, with one short line about how code works in the top corner. */
export function HomeBinary() {
  return (
    <section aria-labelledby="binary-title" className="home-binary relative overflow-hidden">
      <BinaryField className="absolute inset-0 h-full w-full cursor-crosshair touch-manipulation" />
      <div className="pointer-events-none relative mx-auto flex min-h-[34rem] w-full max-w-[85rem] items-start px-5 py-6 sm:min-h-[38rem] md:px-10 md:py-12 lg:min-h-[46rem]">
        <div className="home-binary-panel w-full max-w-[34rem] px-6 py-6 md:px-9 md:py-8">
          <p className="home-label">in binary</p>
          <h2 id="binary-title" className="home-title mt-3 text-[clamp(2.1rem,5vw,4.4rem)]">
            Two digits. <em>Endless</em> ideas.
          </h2>
          <p className="mt-4 max-w-md text-[var(--home-ink-soft)]">
            Every game, app and website comes down to 0s and 1s. Move, click or tap anywhere on the field to flip them.
          </p>
        </div>
      </div>
    </section>
  );
}
