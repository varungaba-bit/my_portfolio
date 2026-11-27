import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline';
import { experienceData } from '@/data/experience';

export default function Experience() {
  return (
    <>
      <SeoHead
        title="Experience"
        description="Professional experience and internships across software engineering, AI, cloud, and cybersecurity domains."
        path="/experience"
      />

      <div className="space-y-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Experience &amp; Internships"
          description="Multiple internships across different technical domains. Update company names, positions, dates, achievements, and certificate links in src/data/experience.ts."
        />

        <ExperienceTimeline items={experienceData} />
      </div>
    </>
  );
}
