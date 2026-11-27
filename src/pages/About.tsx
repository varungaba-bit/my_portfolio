import { Compass, Heart, Lightbulb, Milestone, Target } from 'lucide-react';
import { ResumeButton } from '@/components/common/ResumeButton';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { aboutData } from '@/data/about';
import { educationData } from '@/data/education';
import { profileData } from '@/data/profile';

export default function About() {
  return (
    <>
      <SeoHead
        title="About"
        description={`Learn more about ${profileData.name} — background, B.Tech. & M.Tech. education, engineering philosophy, and milestones.`}
        path="/about"
      />

      <div className="space-y-12">
        <SectionHeading
          eyebrow="Identity & Journey"
          title="About Me"
          description={aboutData.intro}
          action={<ResumeButton variant="outline" size="sm" />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 rounded-3xl glass-panel p-6 space-y-4">
            <img
              src={profileData.profileImage}
              alt={profileData.profileImageAlt}
              className="w-full aspect-square rounded-2xl object-cover border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            />
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">{profileData.name}</h2>
              <p className="font-mono text-xs text-[var(--accent-green)]">
                {profileData.titles.slice(0, 2).join(' • ')}
              </p>
              <p className="text-xs text-[var(--text-muted)]">{profileData.location}</p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <section className="rounded-3xl glass-panel p-6 sm:p-7 space-y-4">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Personal Journey</h2>
              <div className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {aboutData.journey.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <section className="rounded-3xl glass-panel p-6 space-y-3">
                <div className="flex items-center gap-2 text-[var(--accent-purple)]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">Career Objectives</h2>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {aboutData.careerObjectives}
                </p>
              </section>

              <section className="rounded-3xl glass-panel p-6 space-y-3">
                <div className="flex items-center gap-2 text-[var(--accent-blue)]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">Education Snapshot</h2>
                </div>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  {educationData.map((edu) => (
                    <li key={edu.id} className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[var(--text-primary)]">{edu.degree}</span>
                      <span className="font-mono text-xs text-[var(--accent-green)]">{edu.status}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-3xl glass-panel p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-[var(--accent-green)]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Development Philosophy</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {aboutData.developmentPhilosophy.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-4 py-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl glass-panel p-6 space-y-3">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Technical Interests</h2>
              <div className="flex flex-wrap gap-2">
                {aboutData.technicalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-3 py-1.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-3xl glass-panel p-6 space-y-3">
              <div className="flex items-center gap-2 text-[var(--accent-purple)]">
                <Heart className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[var(--text-primary)]">Personal Interests</h2>
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc list-inside">
                {aboutData.personalInterests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Milestone className="h-5 w-5 text-[var(--accent-green)]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Educational &amp; Professional Milestones
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[var(--accent-green)] before:via-[var(--accent-blue)] before:to-transparent">
            {aboutData.milestones.map((item) => (
              <article
                key={item.id}
                className="relative rounded-3xl glass-panel p-5 sm:p-6 space-y-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[26px] top-6 h-3 w-3 rounded-full bg-[var(--accent-green)] ring-4 ring-[var(--bg-primary)]"
                />
                <p className="font-mono text-xs text-[var(--accent-green)]">{item.period}</p>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
                <p className="text-sm font-medium text-[var(--accent-purple)]">{item.subtitle}</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
