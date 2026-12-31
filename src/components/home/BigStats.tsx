import { IMPACT_STATS, formatStat } from "@/lib/stats";

/** CWP's figures as big display numbers with dashed rules between them. */
export function BigStats({ className = "" }: { readonly className?: string }) {
  return (
    <dl className={`mx-auto grid w-full max-w-[85rem] grid-cols-2 gap-y-10 px-5 md:grid-cols-5 md:px-10 ${className}`}>
      {IMPACT_STATS.map((stat, index) => (
        <div key={stat.label} className={`home-stat ${index === IMPACT_STATS.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
          <dt className="order-2 mt-2 text-sm text-[var(--home-ink-soft)]">{stat.label}</dt>
          <dd className="home-title order-1 text-[clamp(3rem,6vw,5.5rem)] leading-none">{formatStat(stat)}</dd>
        </div>
      ))}
    </dl>
  );
}
