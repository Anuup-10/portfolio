import { useRef, useState, type FormEvent } from 'react';
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import {
  EMPTY_CONTACT,
  buildMailto,
  isValidContact,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from '../../lib/contact';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface ContactSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

type FormStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'notice'; tone: 'ok' | 'warn'; text: string };

const FIELD_ORDER: (keyof ContactErrors)[] = ['name', 'email', 'subject', 'message'];

export function ContactSection({ section, content }: ContactSectionProps) {
  const { contact, contactEndpoint } = content;
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactErrors, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (touched[key as keyof ContactErrors]) {
      const next = validateContact({ ...values, [key]: value });
      setErrors((prev) => ({ ...prev, [key]: next[key as keyof ContactErrors] }));
    }
  }

  function blur(key: keyof ContactErrors) {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const next = validateContact(values);
    setErrors((prev) => ({ ...prev, [key]: next[key] }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (!isValidContact(values)) {
      const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
      if (firstInvalid) {
        const field = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
        field?.focus();
      }
      return;
    }

    setStatus({ state: 'submitting' });
    const result = await submitContact(contactEndpoint, values);

    if (result.ok) {
      setValues(EMPTY_CONTACT);
      setTouched({});
      setErrors({});
      setStatus({ state: 'notice', tone: 'ok', text: 'Thanks — your message was delivered.' });
      return;
    }

    if (result.reason === 'not-configured') {
      setStatus({
        state: 'notice',
        tone: 'warn',
        text: 'This form is not connected to a delivery service yet, so your message has not been sent. Please use one of the contact channels listed alongside the form.',
      });
    } else if (result.reason === 'network') {
      setStatus({
        state: 'notice',
        tone: 'warn',
        text: 'The message service could not be reached. Your message was not sent — please try again later or use another contact channel.',
      });
    } else {
      setStatus({
        state: 'notice',
        tone: 'warn',
        text: 'The message could not be accepted. Your message was not sent — please check the fields and try again.',
      });
    }
  }

  const fieldClass = (invalid: boolean) =>
    `w-full rounded-lg border bg-obsidian px-4 py-3 text-[0.95rem] text-chalk placeholder:text-ash/50 transition-colors focus:outline-none ${
      invalid ? 'border-rose-400/70 focus:border-rose-300' : 'border-[var(--hairline-strong)] focus:border-mint'
    }`;

  const mailtoHref = contact.email ? buildMailto(contact.email, values) : null;

  return (
    <SectionShell section={section} lede="Open to conversations about security operations, detection, and entry-level opportunities.">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-chalk/90">{contact.note}</p>

          <ul className="hairline-t mt-10" role="list">
            <li className="border-b border-[var(--hairline)] py-5">
              <p className="eyebrow text-ash/70">GitHub</p>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-2 inline-flex items-center gap-2 font-display text-xl"
              >
                <Github aria-hidden="true" className="h-5 w-5" />
                github.com/Anuup-10
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li className="border-b border-[var(--hairline)] py-5">
              <p className="eyebrow text-ash/70">Email</p>
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="link mt-2 inline-flex items-center gap-2 font-display text-xl">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                  {contact.email}
                </a>
              ) : (
                <p className="mt-2 inline-flex items-center gap-2 font-display text-xl text-ash">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                  Email address pending
                </p>
              )}
            </li>
            <li className="border-b border-[var(--hairline)] py-5">
              <p className="eyebrow text-ash/70">LinkedIn</p>
              {contact.linkedin ? (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-2 inline-flex items-center gap-2 font-display text-xl"
                >
                  <Linkedin aria-hidden="true" className="h-5 w-5" />
                  LinkedIn profile
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <p className="mt-2 inline-flex items-center gap-2 font-display text-xl text-ash">
                  <Linkedin aria-hidden="true" className="h-5 w-5" />
                  LinkedIn profile pending
                </p>
              )}
            </li>
            <li className="border-b border-[var(--hairline)] py-5">
              <p className="eyebrow text-ash/70">Location</p>
              <p className="mt-2 inline-flex items-center gap-2 font-display text-xl text-chalk">
                <MapPin aria-hidden="true" className="h-5 w-5 text-mint" />
                {contact.location}
              </p>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="surface p-6 sm:p-8" aria-label="Contact form">
            <h3 className="font-display text-3xl text-chalk">Send a message</h3>
            <p className="mt-2 text-sm leading-relaxed text-ash">
              Fields marked required. Nothing is sent until the form is connected to a delivery service and you press
              send.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="eyebrow mb-2 block text-ash/80">
                  Name <span className="text-mint">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  value={values.name}
                  onChange={(e) => update('name', e.target.value)}
                  onBlur={() => blur('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={fieldClass(Boolean(errors.name))}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-2 text-xs text-rose-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="eyebrow mb-2 block text-ash/80">
                  Email <span className="text-mint">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  maxLength={254}
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  onBlur={() => blur('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={fieldClass(Boolean(errors.email))}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-2 text-xs text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-subject" className="eyebrow mb-2 block text-ash/80">
                  Subject <span className="text-mint">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={120}
                  value={values.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  onBlur={() => blur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={fieldClass(Boolean(errors.subject))}
                  placeholder="What would you like to discuss?"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-2 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="eyebrow mb-2 block text-ash/80">
                  Message <span className="text-mint">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  maxLength={2000}
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  onBlur={() => blur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                  className={`${fieldClass(Boolean(errors.message))} resize-y`}
                  placeholder="Write your message here"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-2 text-xs text-rose-300">
                    {errors.message}
                  </p>
                ) : (
                  <p id="contact-message-hint" className="mt-2 text-xs text-ash/70">
                    {values.message.length}/2000 characters
                  </p>
                )}
              </div>

              {/* Honeypot field: hidden from people and assistive tech, visible to naive bots. */}
              <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => update('website', e.target.value)}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary" disabled={status.state === 'submitting'}>
                <Send aria-hidden="true" className="h-4 w-4" />
                {status.state === 'submitting' ? 'Sending…' : 'Send message'}
              </button>
              {mailtoHref && (
                <a href={mailtoHref} className="link text-sm">
                  Or open in your email app
                </a>
              )}
            </div>

            <div role="status" aria-live="polite" className="mt-5">
              {status.state === 'notice' && (
                <p
                  className={`rounded-xl border p-4 text-sm leading-relaxed ${
                    status.tone === 'ok'
                      ? 'border-mint/40 bg-mint/10 text-mint'
                      : 'border-amber-300/30 bg-amber-300/[0.07] text-amber-100/90'
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}
