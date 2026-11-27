import { useMemo, useState } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { ProjectFilter } from '@/components/projects/ProjectFilter';
import { ProjectGrid } from '@/components/projects/ProjectGrid';
import { projectsData } from '@/data/projects';

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Projects"
        description="Explore AI & ML, Generative AI, Python, Cybersecurity, Cloud Computing, and Web Development projects."
        path="/projects"
      />

      <div className="space-y-6">
        <SectionHeading
          eyebrow="Engineering Showcase"
          title="Projects"
          description="Editable placeholder projects demonstrating AI, Python, Cybersecurity, Cloud, and Web architectures. Replace with your own builds in src/data/projects.ts."
        />

        <ProjectFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <ProjectGrid
          projects={filteredProjects}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedCategory('All');
          }}
        />
      </div>
    </>
  );
}
