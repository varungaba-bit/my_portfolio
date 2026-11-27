import { useParams } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { SeoHead } from '@/components/common/SeoHead';
import { ProjectDetailsView } from '@/components/projects/ProjectDetails';
import { projectsData } from '@/data/projects';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Project Not Found"
          description="The requested project could not be found."
          path={`/projects/${slug ?? ''}`}
        />
        <div className="rounded-3xl glass-panel p-10 text-center space-y-4 my-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-purple)]">
            404 // Project Not Found
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            We couldn&apos;t find that project
          </h1>
          <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
            The project slug may have changed or hasn&apos;t been added to src/data/projects.ts yet.
          </p>
          <Button to="/projects" variant="primary" size="md">
            Back to All Projects
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
      />
      <ProjectDetailsView project={project} />
    </>
  );
}
