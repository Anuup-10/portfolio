import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CertificationsSection } from './CertificationsSection';
import { ContactSection } from './ContactSection';
import { InvestigationsSection } from './InvestigationsSection';
import { ResponseSection } from './ResponseSection';
import { portfolio } from '../../content/portfolio';
import type { PortfolioContent } from '../../content/types';
import { getSections } from '../../lib/sections';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ContactSection', () => {
  const section = getSections(portfolio).find((s) => s.id === 'contact')!;

  it('shows validation errors and focuses the first invalid field on an empty submit', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    render(<ContactSection section={section} content={portfolio} />);

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter your email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please add a short subject/i)).toBeInTheDocument();
    expect(screen.getByText(/please write a message/i)).toBeInTheDocument();
    expect(document.querySelector('#contact-name')).toHaveFocus();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('reports honestly that no delivery service is configured and never claims success', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const content: PortfolioContent = { ...portfolio, contactEndpoint: null };
    render(<ContactSection section={section} content={content} />);

    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: 'Test Visitor' } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'visitor@example.com' } });
    fireEvent.change(screen.getByLabelText(/^subject/i), { target: { value: 'Hello there' } });
    fireEvent.change(screen.getByLabelText(/^message/i), {
      target: { value: 'This is a sufficiently long test message.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/not connected to a delivery service yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/your message was delivered/i)).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('delivers through the configured endpoint without including the honeypot field', async () => {
    const fetchSpy = vi.fn(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchSpy);
    const content: PortfolioContent = { ...portfolio, contactEndpoint: 'https://forms.example.test/submit' };
    render(<ContactSection section={section} content={content} />);

    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: '  Test Visitor  ' } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'visitor@example.com' } });
    fireEvent.change(screen.getByLabelText(/^subject/i), { target: { value: 'Hello there' } });
    fireEvent.change(screen.getByLabelText(/^message/i), {
      target: { value: 'This is a sufficiently long test message.' },
    });
    const honeypot = document.querySelector<HTMLInputElement>('input[name="website"]');
    expect(honeypot).not.toBeNull();
    expect(honeypot!.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(honeypot!.value).toBe('');

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/your message was delivered/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://forms.example.test/submit');
    expect(init.method).toBe('POST');
    const body = JSON.parse(String(init.body));
    expect(body.name).toBe('Test Visitor');
    expect(body).not.toHaveProperty('website');
  });

  it('silently rejects a submission that fills the honeypot without calling the endpoint', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const content: PortfolioContent = { ...portfolio, contactEndpoint: 'https://forms.example.test/submit' };
    render(<ContactSection section={section} content={content} />);

    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: 'Test Bot' } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'bot@example.com' } });
    fireEvent.change(screen.getByLabelText(/^subject/i), { target: { value: 'Hello there' } });
    fireEvent.change(screen.getByLabelText(/^message/i), {
      target: { value: 'This is a sufficiently long test message.' },
    });
    fireEvent.change(document.querySelector('input[name="website"]')!, {
      target: { value: 'http://spam.example' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/could not be accepted/i)).toBeInTheDocument();
    expect(screen.queryByText(/your message was delivered/i)).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('shows only real channels — pending email and LinkedIn are not fabricated as links', () => {
    render(<ContactSection section={section} content={portfolio} />);
    const github = screen.getByRole('link', { name: /github/i });
    expect(github).toHaveAttribute('href', 'https://github.com/Anuup-10');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByRole('link', { name: /linkedin/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^email/i })).not.toBeInTheDocument();
  });
});

describe('InvestigationsSection and DossierOverlay', () => {
  const section = getSections(portfolio).find((s) => s.id === 'investigations')!;

  it('renders seven cases, each with an accessible open-dossier control', () => {
    render(<InvestigationsSection section={section} content={portfolio} />);
    const buttons = screen.getAllByRole('button', { name: /^open dossier:/i });
    expect(buttons).toHaveLength(7);
    expect(buttons[0]).toHaveAccessibleName('Open dossier: CASE 001 SIEM Monitoring and Threat Detection');
  });

  it('opens a dossier with all ten parts and illustrative samples', async () => {
    render(<InvestigationsSection section={section} content={portfolio} />);
    fireEvent.click(screen.getByRole('button', { name: /open dossier: case 001/i }));

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    const partHeadings = dialog.querySelectorAll('section[aria-labelledby^="dossier-part-"] h3');
    expect(Array.from(partHeadings).map((h) => h.textContent)).toEqual([
      'Case overview',
      'Problem statement',
      'Investigation context',
      'Methodology',
      'Technologies',
      'Detection logic',
      'Analysis',
      'Findings',
      'Resolution & recommendations',
      'Lessons learned',
    ]);
    expect(dialog.textContent).toMatch(/not a real customer incident/i);
    expect(dialog.querySelectorAll('figure')).toHaveLength(portfolio.cases[0].samples.length);
  });

  it('closes the dossier with Escape and returns focus to the opener', async () => {
    render(<InvestigationsSection section={section} content={portfolio} />);
    const opener = screen.getByRole('button', { name: /open dossier: case 002/i });
    opener.focus();
    fireEvent.click(opener);
    await screen.findByRole('dialog');
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(opener).toHaveFocus());
  });

  it('closes the dossier from the explicit close button', async () => {
    render(<InvestigationsSection section={section} content={portfolio} />);
    fireEvent.click(screen.getByRole('button', { name: /open dossier: case 003/i }));
    await screen.findByRole('dialog');
    fireEvent.click(screen.getByRole('button', { name: /close case 003 dossier/i }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });
});

describe('CertificationsSection', () => {
  it('renders nothing when no certifications are supplied', () => {
    const section = { ...getSections(portfolio).find((s) => s.id === 'contact')!, id: 'certifications' as const, label: 'Certifications', heading: 'Verified knowledge', number: '08', nodeLabel: null };
    const { container } = render(<CertificationsSection section={section} content={portfolio} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders supplied certifications with a pending or real verification link', () => {
    const section = { ...getSections(portfolio).find((s) => s.id === 'contact')!, id: 'certifications' as const, label: 'Certifications', heading: 'Verified knowledge', number: '08', nodeLabel: null };
    const content: PortfolioContent = {
      ...portfolio,
      certifications: [
        { id: 'one', name: 'Sample credential one', issuer: 'Sample issuer', year: '2026', url: null },
        { id: 'two', name: 'Sample credential two', issuer: 'Sample issuer', year: '2025', url: 'https://example.test/verify' },
      ],
    };
    render(<CertificationsSection section={section} content={content} />);
    expect(screen.getByRole('heading', { name: /verified knowledge/i })).toBeInTheDocument();
    expect(screen.getByText('Sample credential one')).toBeInTheDocument();
    expect(screen.getByText(/verification link pending/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /verify credential/i });
    expect(link).toHaveAttribute('href', 'https://example.test/verify');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

describe('ResponseSection', () => {
  const section = getSections(portfolio).find((s) => s.id === 'response')!;

  it('renders the incident response lifecycle on the ink band as section 04', () => {
    const { container } = render(<ResponseSection section={section} content={portfolio} />);

    const root = container.querySelector('#response');
    expect(root).not.toBeNull();
    expect(root).toHaveClass('sheet', 'sheet--ink');
    expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument();
    expect(root?.textContent).toContain('04');
    expect(root?.querySelector('ol.response-rail')).not.toBeNull();
  });

  it('lists every phase in order with summary, actions and output', () => {
    const { container } = render(<ResponseSection section={section} content={portfolio} />);

    const phases = Array.from(container.querySelectorAll('ol.response-rail h3')).map((h) => h.textContent);
    expect(phases).toEqual(portfolio.response.phases.map((phase) => phase.name));

    const articles = container.querySelectorAll('ol.response-rail article');
    expect(articles).toHaveLength(portfolio.response.phases.length);
    portfolio.response.phases.forEach((phase, i) => {
      const text = articles[i].textContent ?? '';
      expect(text).toContain(phase.summary);
      expect(text).toContain(phase.output);
      phase.actions.forEach((action) => expect(text).toContain(action));
    });
  });

  it('labels the lifecycle as lab practice and illustrative, and lists operating principles', () => {
    const { container } = render(<ResponseSection section={section} content={portfolio} />);

    expect(screen.getByText('Lab practice')).toBeInTheDocument();
    expect(screen.getByText('Illustrative · lab practice')).toBeInTheDocument();
    const note = screen.getByRole('note');
    expect(note.textContent).toMatch(/illustrative/i);
    expect(note.textContent).toContain(portfolio.response.note);

    const principles = Array.from(container.querySelectorAll('ul.response-principles > li')).map(
      (li) => li.textContent,
    );
    expect(principles).toHaveLength(portfolio.response.principles.length);
  });
});
