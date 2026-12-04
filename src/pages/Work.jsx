import PageHeader from '../components/PageHeader.jsx';
import SampleWork from '../components/SampleWork.jsx';
import Testimonials from '../components/Testimonials.jsx';

/** Work: sample builds + client stories from across Patna. */
export default function Work() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Sites That Convert"
        lede="Bazar Samiti se Kankarbagh tak — har project mobile-first banaya gaya, clear hierarchy aur WhatsApp inquiry button ke saath. Neeche real client stories bhi hain."
      />
      <SampleWork />
      <Testimonials />
    </>
  );
}
