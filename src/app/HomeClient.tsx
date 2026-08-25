'use client';

import Hero                    from '@/components/sections/home/Hero';
import IdentityStrip           from '@/components/sections/home/IdentityStrip';
import FeaturedWork            from '@/components/sections/home/FeaturedWork';
import ProjectsConstellation   from '@/components/sections/home/ProjectsConstellation';
import ServicesSection         from '@/components/sections/home/ServicesSection';
import PhilosophySection       from '@/components/sections/home/PhilosophySection';
import TechArsenal             from '@/components/sections/home/TechArsenal';
import EmpireCTA               from '@/components/sections/home/EmpireCTA';

export default function HomeClient() {
  return (
    <main>
      {/* S1: "Hi, I'm Jaggu" + terminal */}
      <Hero />

      {/* S2: Vibe Coder / AI Architect / Empire Builder */}
      <IdentityStrip />

      {/* S3: Featured — Hotel Royal Palace LIVE */}
      <FeaturedWork />

      {/* S4: All 12 projects — bento grid */}
      <ProjectsConstellation />

      {/* S5: 3 service tiers */}
      <ServicesSection />

      {/* S6: Why I build the way I build */}
      <PhilosophySection />

      {/* S7: Tech arsenal + stats */}
      <TechArsenal />

      {/* S8: Let's build your empire together */}
      <EmpireCTA />
    </main>
  );
}
