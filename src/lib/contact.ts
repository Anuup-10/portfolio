export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot field — must stay empty. Real users never see it. */
  website: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const EMPTY_CONTACT: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Pure, synchronous validation so it can be unit-tested without a DOM. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  const name = values.name.trim();
  if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  else if (name.length > 80) errors.name = 'Name must be 80 characters or fewer.';

  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';

  const subject = values.subject.trim();
  if (subject.length < 3) errors.subject = 'Please add a short subject (at least 3 characters).';
  else if (subject.length > 120) errors.subject = 'Subject must be 120 characters or fewer.';

  const message = values.message.trim();
  if (message.length < 10) errors.message = 'Please write a message of at least 10 characters.';
  else if (message.length > 2000) errors.message = 'Message must be 2,000 characters or fewer.';

  return errors;
}

export function isValidContact(values: ContactValues): boolean {
  return Object.keys(validateContact(values)).length === 0;
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'network' | 'rejected'; status?: number };

/** Timeout wrapper so a hanging endpoint cannot leave the form spinning forever. */
async function fetchWithTimeout(input: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Sends the contact message ONLY when a real endpoint is configured.
 * Without an endpoint it never pretends to succeed — callers show an honest
 * "not configured" state instead.
 */
export async function submitContact(
  endpoint: string | null,
  values: ContactValues,
  timeoutMs = 10000,
): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: 'not-configured' };

  // Bot trap: silently drop without sending, report as rejected so nothing looks "sent".
  if (values.website.trim() !== '') return { ok: false, reason: 'rejected' };

  try {
    const response = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      },
      timeoutMs,
    );
    return response.ok ? { ok: true } : { ok: false, reason: 'rejected', status: response.status };
  } catch {
    return { ok: false, reason: 'network' };
  }
}

/** Builds a mailto: fallback link when an email address is configured. */
export function buildMailto(email: string, values: ContactValues): string {
  const subject = encodeURIComponent(values.subject.trim() || 'Hello from your portfolio');
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n— ${values.name.trim()}${values.email.trim() ? ` (${values.email.trim()})` : ''}`,
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
