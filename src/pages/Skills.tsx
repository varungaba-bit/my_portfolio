import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { SkillCategory } from '@/components/skills/SkillCategory';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <>
      <SeoHead
        title="Skills"
        description="Categorized technical skills across Python, AI & Machine Learning, Generative AI, LLMs, Backend Development, Cybersecurity, and Cloud."
        path="/skills"
      />

      <div className="space-y-12">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Skills &amp; Domains"
          description="Focused technical domains without arbitrary percentages—organized for clarity and easy updates in src/data/skills.ts."
        />

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </>
  );
}
