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

const HINT_CLASS =
  'font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]';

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

  const mailtoHref = contact.email ? buildMailto(contact.email, values) : null;

  return (
    <SectionShell
      section={section}
      tone="deep"
      lede="Open to conversations about security operations, detection, and entry-level opportunities."
    >
      <div className="ledger grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="max-w-[46ch] text-[1.05rem] leading-[1.75] text-[var(--text-soft)]">{contact.note}</p>

          <ul className="mt-10 border-t-2 border-[var(--text)]" role="list">
            <li className="border-b border-[var(--paper-line-strong)] py-5">
              <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">GitHub</p>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text)]"
              >
                <Github aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--vermilion-text)]" />
                github.com/Anuup-10
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li className="border-b border-[var(--paper-line-strong)] py-5">
              <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">Email</p>
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="link mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text)]"
                >
                  <Mail aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--vermilion-text)]" />
                  {contact.email}
                </a>
              ) : (
                <p className="mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text-soft)]">
                  <Mail aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--text-faint)]" />
                  Email address pending
                </p>
              )}
            </li>
            <li className="border-b border-[var(--paper-line-strong)] py-5">
              <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">LinkedIn</p>
              {contact.linkedin ? (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text)]"
                >
                  <Linkedin aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--vermilion-text)]" />
                  LinkedIn profile
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <p className="mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text-soft)]">
                  <Linkedin aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--text-faint)]" />
                  LinkedIn profile pending
                </p>
              )}
            </li>
            <li className="border-b border-[var(--paper-line-strong)] py-5">
              <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">Location</p>
              <p className="mt-2 inline-flex items-center gap-2.5 font-display text-[1.35rem] leading-snug text-[var(--text)]">
                <MapPin aria-hidden="true" className="h-[1.15rem] w-[1.15rem] shrink-0 text-[var(--teal)]" />
                {contact.location}
              </p>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="fiche fiche--deep"
            aria-label="Contact form"
          >
            <div className="px-2 pb-1 pt-2 sm:px-4 sm:pb-3 sm:pt-4">
              <p className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                Transmission form
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.06] text-[var(--text)]">
                Send a message
              </h3>
              <p className="mt-3 text-[0.92rem] leading-[1.7] text-[var(--text-soft)]">
                Fields marked required. Nothing is sent until the form is connected to a delivery service and you press
                send.
              </p>
              <div className="rule-ink mt-6" aria-hidden="true" />

              <div className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-2">
                <div className="field">
                  <label htmlFor="contact-name">
                    Name <span className="text-[var(--vermilion-text)]" aria-hidden="true">*</span>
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
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field__error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-email">
                    Email <span className="text-[var(--vermilion-text)]" aria-hidden="true">*</span>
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
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field__error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field sm:col-span-2">
                  <label htmlFor="contact-subject">
                    Subject <span className="text-[var(--vermilion-text)]" aria-hidden="true">*</span>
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
                    placeholder="What would you like to discuss?"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="field__error">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="field sm:col-span-2">
                  <label htmlFor="contact-message">
                    Message <span className="text-[var(--vermilion-text)]" aria-hidden="true">*</span>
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
                    placeholder="Write your message here"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="field__error">
                      {errors.message}
                    </p>
                  ) : (
                    <p id="contact-message-hint" className={HINT_CLASS}>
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

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button type="submit" className="btn btn--signal" disabled={status.state === 'submitting'}>
                  <Send aria-hidden="true" className="h-4 w-4" />
                  {status.state === 'submitting' ? 'Sending…' : 'Send message'}
                </button>
                {mailtoHref && (
                  <a href={mailtoHref} className="link font-mono text-[var(--step--1)] uppercase tracking-[0.1em]">
                    Or open in your email app
                  </a>
                )}
              </div>

              <div role="status" aria-live="polite" className="mt-6">
                {status.state === 'notice' && (
                  <p
                    className={`border-l-2 pl-4 text-[0.9rem] leading-[1.7] text-[var(--text)] ${
                      status.tone === 'ok'
                        ? 'border-[var(--teal)]'
                        : 'border-[var(--amber)]'
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}
