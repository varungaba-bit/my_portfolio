import { ArrowRight } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { Button } from '@/components/common/Button';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';

export function FeaturedProjects() {
  const featured = projectsData.filter((project) => project.featured).slice(0, 3);

  return (
    <section aria-labelledby="featured-projects-heading" className="py-10 sm:py-14">
      <SectionHeading
        headingId="featured-projects-heading"
        eyebrow="Selected Work"
        title="Featured Projects"
        description="Editable project templates ready to showcase your AI, Python, cloud, and cybersecurity builds."
        action={
          <Button to="/projects" variant="outline" size="sm">
            <span>All Projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
