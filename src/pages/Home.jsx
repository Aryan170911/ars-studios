import Hero from '../components/Hero.jsx';
import Capabilities from '../components/Capabilities.jsx';
import SampleWork from '../components/SampleWork.jsx';

/** Landing page: pitch → what we do → proof of work → footer CTA. */
export default function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <SampleWork />
    </>
  );
}
