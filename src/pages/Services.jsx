import PageHeader from '../components/PageHeader.jsx';
import Capabilities from '../components/Capabilities.jsx';
import Process from '../components/Process.jsx';

/** Services: full capability list + the zero-risk 3-step flow. */
export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="End-to-End Setup"
        title="Websites, Maps & Leads — Sab Kuch"
        lede="Patna ke coaching institutes, clinics, aur local businesses ke liye char core services. Har kaam mobile-first aur 4G-optimized — 48-hour launch ke saath."
      />
      <Capabilities />
      <Process />
    </>
  );
}
