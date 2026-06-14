import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import About from '@/components/sections/About';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Work />
      <About />
      <CTA />
    </>
  );
}
