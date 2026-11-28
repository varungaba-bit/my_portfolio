import { ArrowUpRight, Briefcase, Compass, Cpu, FolderGit2, GraduationCap, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { educationData } from '@/data/education';
import { experienceData } from '@/data/experience';
import { profileData } from '@/data/profile';
import { projectsData } from '@/data/projects';
import { SectionHeading } from '@/components/common/SectionHeading';

export function BentoGrid() {
  const featuredCount = projectsData.filter((p) => p.featured).length;

  return (
    <section aria-labelledby="bento-heading" className="py-10 sm:py-14">
      <SectionHeading
        headingId="bento-heading"
        eyebrow="Overview Matrix"
        title="Engineering Snapshot"
        description="A structured view across my background, core technical domains, academic journey, and current focus."
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
        {/* About Me */}
        <Link
          to="/about"
          className="group md:col-span-3 rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                <User className="h-4 w-4" aria-hidden="true" />
                About Me
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-green)] transition-colors" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Bridging Software Engineering &amp; Applied AI
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Completed B.Tech. and currently pursuing M.Tech., with hands-on exposure from multiple internships across technical domains.
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-green)]">
            Explore full story →
          </span>
        </Link>

        {/* Technical Domains */}
        <Link
          to="/skills"
          className="group md:col-span-3 rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-purple)]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Technical Domains
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-purple)] transition-colors" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {profileData.domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-purple)]">
            View categorized skills →
          </span>
        </Link>

        {/* Featured Projects */}
        <Link
          to="/projects"
          className="group md:col-span-2 rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                Featured Projects
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-blue)] transition-colors" aria-hidden="true" />
            </div>
            <p className="text-2xl font-display font-bold text-[var(--text-primary)]">
              {featuredCount} Featured Templates
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Searchable portfolio showcase with category filters and dynamic architecture detail pages.
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-blue)]">
            Browse projects →
          </span>
        </Link>

        {/* Current Focus */}
        <div className="md:col-span-4 rounded-3xl glass-panel p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Current Focus
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {profileData.currentFocus.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education */}
        <Link
          to="/education"
          className="group md:col-span-3 rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Education
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-blue)] transition-colors" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 px-3 py-2"
                >
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{edu.degree}</span>
                  <span className="font-mono text-[11px] text-[var(--accent-green)]">{edu.status}</span>
                </div>
              ))}
            </div>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-blue)]">
            Academic timeline &amp; coursework →
          </span>
        </Link>

        {/* Professional Experience */}
        <Link
          to="/experience"
          className="group md:col-span-3 rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-purple)]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                Professional Experience
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent-purple)] transition-colors" aria-hidden="true" />
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Multiple internships across software development, AI, cloud, and security domains. Currently configured with {experienceData.length} editable internship timeline slots.
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent-purple)]">
            View experience timeline →
          </span>
        </Link>
      </div>
    </section>
  );
}
