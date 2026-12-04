import { useReveal } from '../motion.js';

const STEPS = [
  {
    num: '01',
    title: 'Free Mobile Preview',
    body: 'Share your logo, photos, and services on WhatsApp. We draft your site within 24 hours.',
  },
  {
    num: '02',
    title: '48-Hour Customization',
    body: 'We polish content, configure direct WhatsApp links, and sync Google Business Profile.',
  },
  {
    num: '03',
    title: 'Launch & Pay via UPI',
    body: 'Your site goes live under your own domain name. You pay only after seeing it work live.',
  },
];

/** Zero-risk 3-step process strip — plan.md §3 Section 6. */
export default function Process() {
  const revealRef = useReveal();

  return (
    <section id="process" className="scroll-mt-20 bg-bg-main">
      <div ref={revealRef} className="container-x py-space-xl md:py-space-3xl">
        <div className="mb-space-md">
          <span className="text-label-sm-mobile font-semibold uppercase tracking-wider text-accent-primary md:text-label-sm">
            Simple Flow
          </span>
          <h2 className="mt-1 font-display text-headline-lg-mobile font-bold text-balance text-ink-primary md:text-headline-lg">
            3-Step Process
          </h2>
          <p className="mt-1 text-body-base text-ink-secondary">
            Pehle live site dekhiye, phir pay kijiye.
          </p>
        </div>

        <div className="grid gap-space-sm md:grid-cols-3 md:gap-gutter">
          {STEPS.map((s) => (
            <div key={s.num} className="flex items-start gap-space-sm rounded-lg border border-hairline bg-bg-main p-space-md">
              <span className="font-display text-headline-lg font-bold leading-none text-accent-red">
                {s.num}
              </span>
              <div>
                <h3 className="font-display text-headline-md-mobile font-bold text-ink-primary md:text-headline-md">
                  {s.title}
                </h3>
                <p className="mt-0.5 text-body-base text-ink-secondary">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
