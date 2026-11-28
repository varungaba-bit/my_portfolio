import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { profileData } from '@/data/profile';
import { CONTACT_API_URL } from '@/lib/constants';
import { formatMailtoUrl, isSafeApiEndpoint, sanitizeText } from '@/lib/utils';
import { contactFormSchema, type ContactFormValues } from '@/lib/validation';
import { Button } from '@/components/common/Button';

type SubmissionState =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | { type: 'unconfigured'; mailtoHref: string };

export function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>({ type: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    // Silent spam drop if honeypot was filled
    if (values.website && values.website.length > 0) {
      setStatus({
        type: 'error',
        message: 'Submission blocked by spam validation.',
      });
      return;
    }

    const cleanPayload = {
      name: sanitizeText(values.name),
      email: sanitizeText(values.email),
      subject: sanitizeText(values.subject),
      message: sanitizeText(values.message),
      website: values.website ?? '',
    };

    // Never pretend to succeed unless a real, safe backend or email endpoint is configured
    if (!isSafeApiEndpoint(CONTACT_API_URL)) {
      const mailtoHref = formatMailtoUrl(
        profileData.email,
        `[Portfolio] ${cleanPayload.subject}`,
        `From: ${cleanPayload.name} (${cleanPayload.email})\n\n${cleanPayload.message}`
      );
      setStatus({ type: 'unconfigured', mailtoHref });
      return;
    }

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanPayload),
      });

      const body = (await response.json().catch(() => null)) as { message?: string; error?: string } | null;

      if (!response.ok) {
        throw new Error(body?.error || body?.message || `Request failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message: body?.message || 'Your message was delivered successfully. Thank you for reaching out!',
      });
      reset();
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to reach the contact service right now. Please try email directly.',
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl glass-panel p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Send a Message</h2>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Validated client-side with Zod.{' '}
          {CONTACT_API_URL
            ? 'Connected to configured contact endpoint.'
            : 'Backend endpoint not configured yet — validated messages open via your email client instead of faking delivery.'}
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-green)] focus:outline-none"
            {...register('name')}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-rose-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-green)] focus:outline-none"
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-rose-400">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Opportunity, collaboration, or question"
          aria-invalid={Boolean(errors.subject)}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-green)] focus:outline-none"
          {...register('subject')}
        />
        {errors.subject && (
          <p role="alert" className="text-xs text-rose-400">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Write your message..."
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-green)] focus:outline-none resize-y"
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className="text-xs text-rose-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {status.type === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-300"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === 'unconfigured' && (
        <div
          role="status"
          className="rounded-2xl border border-sky-500/35 bg-sky-500/10 p-4 space-y-3 text-sm text-[var(--text-secondary)]"
        >
          <div className="flex items-start gap-2.5">
            <Info className="h-5 w-5 text-[var(--accent-blue)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-[var(--text-primary)]">
                Form validated — backend delivery is not configured yet
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                To enable direct API submission, set <code className="font-mono">VITE_CONTACT_API_URL</code> and run the included Express backend (<code className="font-mono">server/index.ts</code>). Until then, you can send your validated message directly with your email client:
              </p>
            </div>
          </div>
          <Button href={status.mailtoHref} variant="primary" size="sm">
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open Draft in Email App</span>
          </Button>
        </div>
      )}

      <Button type="submit" variant="primary" size="md" disabled={isSubmitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
      </Button>
    </form>
  );
}
