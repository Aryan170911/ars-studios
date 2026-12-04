import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import { initSmoothScroll } from './motion.js';

import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Work from './pages/Work.jsx';
import PricingPage from './pages/PricingPage.jsx';
import FaqPage from './pages/FaqPage.jsx';

const PAGES = {
  home: Home,
  services: Services,
  work: Work,
  pricing: PricingPage,
  faq: FaqPage,
};

/**
 * Multi-page shell: same navbar/footer/FWhatsApp on every page, the page
 * body chosen by <body data-page>. Lenis + ScrollTrigger refresh boot once
 * per page load (MPA — no route transitions to manage).
 */
export default function App({ page = 'home' }) {
  useEffect(() => {
    const destroySmoothScroll = initSmoothScroll();

    // Fonts/images can shift layout after load — keep trigger positions true.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 600);

    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(t);
      destroySmoothScroll();
    };
  }, []);

  const Page = PAGES[page] ?? Home;

  return (
    <div className="flex min-h-screen flex-col bg-bg-main">
      <Navbar page={page} />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
