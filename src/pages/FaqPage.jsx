import PageHeader from '../components/PageHeader.jsx';
import Faq from '../components/Faq.jsx';

/** FAQ: hosting, domain, payment, timeline — plus the simple 3-step flow. */
export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help Desk"
        title="Aapke Sawalon ke Jawaab"
        lede="Hosting, domain, payment, timeline — sab kuch seedha jawab. Aur koi sawal ho toh WhatsApp par poochhiye, 10 minute mein clear kar dete hain."
      />
      <Faq />
    </>
  );
}
