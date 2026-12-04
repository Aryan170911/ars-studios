import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { wa, MSG } from '../site.js';

/**
 * Floating mobile-only WhatsApp quick-chat — plan.md §3 Section 7.
 * Lifts away when the footer enters view so it never covers the
 * footer CTA, and clears the iPhone home indicator via safe-area inset.
 */
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-[calc(1.5rem_+_env(safe-area-inset-bottom))] right-4 z-40 transition-all duration-300 md:hidden ${
        hidden ? 'pointer-events-none translate-y-20 opacity-0' : 'opacity-100'
      }`}
    >
      <a
        href={wa(MSG.nav)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp consultation"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-cta-whatsapp text-on-primary shadow-[0_4px_16px_rgba(21,128,61,0.35)] transition-transform duration-200 active:scale-95"
      >
        <Icon name="chat" className="h-6 w-6" />
      </a>
    </div>
  );
}
