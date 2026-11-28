import { useEffect, useState } from 'react';
import { ArrowRight, Cpu, Layers, Mail, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Button } from '@/components/common/Button';
import { ResumeButton } from '@/components/common/ResumeButton';
import { SocialLinks } from '@/components/common/SocialLinks';

const systemNodes = [
  {
    id: 'ai',
    label: 'AI & LLMs',
    icon: Sparkles,
    detail: 'Generative AI, NLP, and intelligent model pipelines',
    accent: 'text-[var(--accent-green)] border-emerald-500/35 bg-emerald-500/10',
  },
  {
    id: 'python',
    label: 'Python Core',
    icon: Terminal,
    detail: 'Clean backend logic, automation, and ML tooling',
    accent: 'text-[var(--accent-blue)] border-sky-500/35 bg-sky-500/10',
  },
  {
    id: 'cloud',
    label: 'Cloud Systems',
    icon: Layers,
    detail: 'Scalable API architecture and cloud-ready deployment',
    accent: 'text-[var(--accent-purple)] border-violet-500/35 bg-violet-500/10',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    icon: ShieldCheck,
    detail: 'Security fundamentals and resilient engineering',
    accent: 'text-[var(--accent-green)] border-emerald-500/35 bg-emerald-500/10',
  },
];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    if (reducedMotion || profileData.titles.length <= 1) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.titles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const currentRole = profileData.titles[roleIndex] ?? profileData.titles[0];
  const selectedNode = systemNodes[activeNode] ?? systemNodes[0];

  return (
    <section aria-labelledby="hero-heading" className="pt-4 sm:pt-8 pb-12 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
          {profileData.availability.show && (
            <div className="inline-flex items-center gap-2.5 rounded-full glass-panel px-3.5 py-1.5 text-xs font-mono text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-green)]" />
              </span>
              <span>{profileData.availability.label}</span>
            </div>
          )}

          <div className="space-y-3">
            <p className="font-display text-lg sm:text-xl font-semibold text-[var(--accent-green)]">
              {profileData.greeting}
            </p>
            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              Building <span className="text-gradient-accent">Intelligent Systems.</span>{' '}
              Engineering Digital Experiences.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Identity //
            </span>
            <span
              key={currentRole}
              className="inline-flex items-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs sm:text-sm font-medium text-[var(--accent-purple)] transition-opacity duration-300"
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{currentRole}</span>
            </span>
          </div>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {profileData.supportingText}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button to="/projects" variant="primary" size="md">
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="secondary" size="md">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </Button>
            <ResumeButton variant="outline" size="md" />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <SocialLinks showLabels />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl glass-panel p-5 sm:p-6 overflow-hidden border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3.5">
                <img
                  src={profileData.profileImage}
                  alt={profileData.profileImageAlt}
                  width={76}
                  height={76}
                  className="h-16 w-16 sm:h-[76px] sm:w-[76px] rounded-2xl object-cover border border-[var(--border-glow)] bg-[var(--bg-secondary)]"
                />
                <div>
                  <p className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    {profileData.name}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    B.Tech. Completed • M.Tech. Pursuing
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 font-mono text-[11px] text-[var(--accent-green)]">
                AI // SWE
              </span>
            </div>

            {/* Interactive Connected Systems Architecture Visual */}
            <div className="pt-5 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>INTERACTIVE SYSTEM TOPOLOGY</span>
                <span>SELECT NODE</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {systemNodes.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = activeNode === index;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(index)}
                      aria-pressed={isActive}
                      className={`group text-left rounded-2xl p-3 border transition-all duration-200 ${
                        isActive
                          ? `${node.accent} shadow-sm`
                          : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 hover:border-[var(--border-glow)]'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-display text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                          {node.label}
                        </span>
                      </div>
                      <p className="text-[11px] leading-snug text-[var(--text-muted)] line-clamp-2">
                        {node.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-green)]">
                    Active Node :: {selectedNode.label}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    0{activeNode + 1} / 0{systemNodes.length}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {selectedNode.detail}. Integrated with modular engineering across Python, ML, Cloud, and Security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
