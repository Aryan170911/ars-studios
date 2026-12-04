import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { scrollToTarget } from '../motion.js';
import { wa, MSG, asset } from '../site.js';

const LINKS = [
  { key: 'services', label: 'Services', href: './services.html' },
  { key: 'work', label: 'Work', href: './work.html' },
  { key: 'pricing', label: 'Pricing', href: './pricing.html' },
  { key: 'faq', label: 'FAQ', href: './faq.html' },
];

/**
 * Sticky navbar — plan.md §3 Section 1, now multi-page.
 * Real page links (MPA) with aria-current active states; the logo returns
 * home. Clicking the link you're already on scrolls to top instead of
 * reloading. Mobile: dropdown sheet animated with the grid-rows 0fr → 1fr
 * trick from the FAQ accordion.
 */
export default function Navbar({ page = 'home' }) {
  const [open, setOpen] = useState(false);

  const go = (e, href, key) => {
    const samePage = key === page || (href === './index.html' && page === 'home');
    if (samePage) {
      // Already here — close the sheet and scroll up instead of reloading.
      e.preventDefault();
      document.body.style.overflow = ''; // unlock before scrolling
      setOpen(false);
      scrollToTarget('#top');
    }
    // Otherwise let the browser navigate (full page load).
  };

  // Close on ESC / outside tap, lock background scroll while open.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e) => {
      if (!e.target.closest('header')) setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  // If the viewport grows to desktop while open, unmount the sheet state.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg-main/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <a
          href="./index.html"
          onClick={(e) => go(e, './index.html', 'home')}
          aria-label="ARS Studios — home"
          className="shrink-0"
        >
          <img
            src={asset('assets/ars-studios-logo.png')}
            alt="ARS Studios"
            className="h-[34px] w-auto mix-blend-multiply md:h-[42px]"
            width="480"
            height="268"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href, l.key)}
                  aria-current={page === l.key ? 'page' : undefined}
                  className={`text-label-md transition-colors hover:text-accent-primary ${
                    page === l.key ? 'font-semibold text-accent-primary' : 'text-ink-muted'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={wa(MSG.nav)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-cta-whatsapp px-4 text-label-sm font-semibold text-on-primary shadow-[0_2px_8px_rgba(21,128,61,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-whatsapp-hover hover:shadow-[0_8px_16px_rgba(21,128,61,0.2)] active:scale-[0.98] md:h-11 md:text-label-md"
          >
            <Icon name="chat" className="h-4 w-4" />
            <span>
              WhatsApp<span className="hidden sm:inline"> Us</span>
            </span>
          </a>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-bg-main text-ink-primary transition-colors hover:text-accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'x' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown sheet */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="container-x border-t border-hairline py-1">
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-hairline">
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href, l.key)}
                    aria-current={page === l.key ? 'page' : undefined}
                    className={`flex min-h-12 items-center justify-between gap-3 text-label-md font-medium transition-colors hover:text-accent-primary ${
                      page === l.key ? 'text-accent-primary' : 'text-ink-primary'
                    }`}
                  >
                    {l.label}
                    <Icon name="arrowRight" className="h-4 w-4 text-accent-primary" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={wa(MSG.nav)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="my-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cta-whatsapp text-label-md font-semibold text-on-primary shadow-[0_2px_8px_rgba(21,128,61,0.25)] transition-all duration-200 active:scale-[0.99]"
            >
              <Icon name="chat" className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
