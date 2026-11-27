import { RevealSection } from '@/components/common/RevealSection';
import { SeoHead } from '@/components/common/SeoHead';
import { BentoGrid } from '@/components/home/BentoGrid';
import { ContactCTA } from '@/components/home/ContactCTA';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Hero } from '@/components/home/Hero';
import { SkillsPreview } from '@/components/home/SkillsPreview';
import { profileData } from '@/data/profile';

export default function Home() {
  return (
    <>
      <SeoHead
        title={profileData.seo.siteTitle}
        description={profileData.seo.siteDescription}
        path="/"
      />
      <Hero />
      <RevealSection>
        <BentoGrid />
      </RevealSection>
      <RevealSection>
        <FeaturedProjects />
      </RevealSection>
      <RevealSection>
        <SkillsPreview />
      </RevealSection>
      <RevealSection>
        <ContactCTA />
      </RevealSection>
    </>
  );
}
