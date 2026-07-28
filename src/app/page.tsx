import Hero from '@/components/sections/home/Hero';
import WhatWeAre from '@/components/sections/home/WhatWeAre';
import Tiers from '@/components/sections/home/Tiers';
import ServicesGrid from '@/components/sections/home/ServicesGrid';
import FeaturedProducts from '@/components/sections/home/FeaturedProducts';
import HowWeBuild from '@/components/sections/home/HowWeBuild';
import AIAgents from '@/components/sections/home/AIAgents';
import ToolsPreview from '@/components/sections/home/ToolsPreview';
import PortfolioPreview from '@/components/sections/home/PortfolioPreview';
import HomeCTA from '@/components/sections/home/HomeCTA';

export const metadata = {
  title: 'AgenticVerse | AI, Automation & Software',
  description: 'Building intelligent systems, AI agents, automation, and scalable software products for the next generation of business.',
};

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeAre />
      <Tiers />
      <ServicesGrid />
      <FeaturedProducts />
      <HowWeBuild />
      <AIAgents />
      <ToolsPreview />
      <PortfolioPreview />
      <HomeCTA />
    </main>
  );
}
