import { useState } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { SocialLinks } from '@/components/common/SocialLinks';
import { ContactForm } from '@/components/contact/ContactForm';
import { profileData } from '@/data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <>
      <SeoHead
        title="Contact"
        description={`Contact ${profileData.name} for software engineering, AI engineering, or collaboration inquiries.`}
        path="/contact"
      />

      <div className="space-y-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          description="Open to conversations around Software Development, AI Engineering, Machine Learning, and innovative collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl glass-panel p-6 space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                  Direct Channels
                </p>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Connect Directly
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  Update your email and profile URLs inside <code className="font-mono">src/data/profile.ts</code> and <code className="font-mono">src/data/socialLinks.ts</code>.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-green)] truncate"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent-green)] shrink-0" aria-hidden="true" />
                    <span className="truncate">{profileData.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-mono text-[var(--text-secondary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{profileData.location}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Social Profiles
                </p>
                <SocialLinks showLabels />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
