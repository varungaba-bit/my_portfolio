import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { EducationTimeline } from '@/components/experience/EducationTimeline';
import { educationData } from '@/data/education';

export default function Education() {
  return (
    <>
      <SeoHead
        title="Education"
        description="Academic timeline of Adarsh Kumar — B.Tech. completed and M.Tech. currently pursuing, with coursework and academic placeholders."
        path="/education"
      />

      <div className="space-y-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          description="Completed B.Tech. and currently pursuing M.Tech. Update institution names, specializations, dates, and academic achievements in src/data/education.ts."
        />

        <EducationTimeline items={educationData} />
      </div>
    </>
  );
}
