import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildMailto, EMPTY_CONTACT, isValidContact, submitContact, validateContact } from './contact';

const VALID = {
  name: 'Test Visitor',
  email: 'visitor@example.com',
  subject: 'Hello there',
  message: 'This is a sufficiently long message for validation.',
  website: '',
};

describe('validateContact', () => {
  it('reports an error for every empty field', () => {
    const errors = validateContact(EMPTY_CONTACT);
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });

  it('rejects malformed email addresses and short messages', () => {
    const errors = validateContact({ ...VALID, email: 'not-an-email', message: 'short' });
    expect(errors.email).toMatch(/valid email/i);
    expect(errors.message).toMatch(/at least 10/i);
  });

  it('enforces upper length limits', () => {
    const errors = validateContact({
      ...VALID,
      name: 'a'.repeat(81),
      subject: 's'.repeat(121),
      message: 'm'.repeat(2001),
    });
    expect(errors.name).toMatch(/80/);
    expect(errors.subject).toMatch(/120/);
    expect(errors.message).toMatch(/2,000/);
  });

  it('accepts a complete, well-formed submission', () => {
    expect(validateContact(VALID)).toEqual({});
    expect(isValidContact(VALID)).toBe(true);
  });

  it('treats whitespace-only values as empty', () => {
    const errors = validateContact({ ...VALID, name: '   ' });
    expect(errors.name).toBeTruthy();
  });
});

describe('submitContact', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('never fakes success when no endpoint is configured', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const result = await submitContact(null, VALID);
    expect(result).toEqual({ ok: false, reason: 'not-configured' });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('does not send when the honeypot field is filled', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const result = await submitContact('https://forms.example.com/send', { ...VALID, website: 'spam' });
    expect(result).toEqual({ ok: false, reason: 'rejected' });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('posts trimmed JSON to the configured endpoint and reports success on 2xx', async () => {
    const fetchSpy = vi.fn(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);
    const result = await submitContact('https://forms.example.com/send', {
      ...VALID,
      name: '  Test Visitor  ',
    });
    expect(result).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://forms.example.com/send');
    expect(init.method).toBe('POST');
    const body = JSON.parse(String(init.body));
    expect(body).toEqual({
      name: 'Test Visitor',
      email: VALID.email,
      subject: VALID.subject,
      message: VALID.message,
    });
    expect(body).not.toHaveProperty('website');
  });

  it('reports rejection for non-2xx responses', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('nope', { status: 429 })));
    const result = await submitContact('https://forms.example.com/send', VALID);
    expect(result).toEqual({ ok: false, reason: 'rejected', status: 429 });
  });

  it('reports a network failure instead of throwing', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new Error('offline'))));
    const result = await submitContact('https://forms.example.com/send', VALID);
    expect(result).toEqual({ ok: false, reason: 'network' });
  });
});

describe('buildMailto', () => {
  it('encodes subject and body and includes the sender address', () => {
    const href = buildMailto('owner@example.com', VALID);
    expect(href.startsWith('mailto:owner@example.com?subject=')).toBe(true);
    expect(href).toContain(encodeURIComponent('Hello there'));
    expect(decodeURIComponent(href)).toContain(VALID.message);
    expect(decodeURIComponent(href)).toContain('visitor@example.com');
  });
});
