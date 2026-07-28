'use client';

import { useState } from 'react';
import Hero from '@/components/sections/home/Hero';
import AudienceSelector from '@/components/sections/home/AudienceSelector';
import SolutionsGrid from '@/components/sections/home/SolutionsGrid';
import InteractiveFlow from '@/components/sections/home/InteractiveFlow';
import FeaturedProducts from '@/components/sections/home/FeaturedProducts';
import AIAgents from '@/components/sections/home/AIAgents';
import PortfolioPreview from '@/components/sections/home/PortfolioPreview';
import HowWeBuild from '@/components/sections/home/HowWeBuild';
import HomeCTA from '@/components/sections/home/HomeCTA';

export default function HomeClient() {
  const [activeGoal, setActiveGoal] = useState<string | null>(null);

  return (
    <main>
      <Hero />
      <AudienceSelector activeGoal={activeGoal} setActiveGoal={setActiveGoal} />
      <SolutionsGrid activeGoal={activeGoal} />
      <InteractiveFlow />
      <FeaturedProducts />
      <AIAgents />
      <PortfolioPreview />
      <HowWeBuild />
      <HomeCTA />
    </main>
  );
}
