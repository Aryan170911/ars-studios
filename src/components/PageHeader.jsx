/**
 * Sub-page header — eyebrow + h1 + lede (page hero for every non-home page).
 * Static by design: it sits above the fold, so content must paint immediately
 * on navigation — no scroll reveal, no flash of hidden text.
 * Wrapped in Clay's full-bleed #efedf0 band (container-x moved to inner div
 * so the band paints edge-to-edge like the home hero).
 */
export default function PageHeader({ eyebrow, title, lede }) {
  return (
    <section id="top" className="bg-hero">
      <div className="container-x pb-space-xl pt-space-xl md:pt-space-2xl">
        <span className="text-label-sm-mobile font-semibold uppercase tracking-wider text-accent-primary md:text-label-sm">
          {eyebrow}
        </span>
        <h1 className="mt-1 max-w-[16ch] font-display text-display-mobile font-extrabold tracking-tight text-balance text-ink-primary md:max-w-[17ch] md:text-display">
          {title}
        </h1>
        <p className="mt-space-sm max-w-[58ch] text-body-base leading-relaxed text-ink-secondary md:text-body-lg">
          {lede}
        </p>
      </div>
    </section>
  );
}
