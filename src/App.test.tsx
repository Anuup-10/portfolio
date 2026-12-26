import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App } from './App';

describe('App smoke test', () => {
  it('renders the hero, the seven visible sections and the skip link', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /I explore the space between\s*signal & threat\./i,
    );

    const ids = Array.from(container.querySelectorAll('main > section[id]')).map((el) => el.id);
    expect(ids).toEqual([
      'top',
      'identity',
      'intelligence',
      'investigations',
      'projects',
      'journey',
      'education',
      'contact',
    ]);

    // Sections are numbered 01–07 while certifications are hidden.
    for (const [index, id] of ids.slice(1).entries()) {
      const section = container.querySelector(`#${id}`)!;
      expect(section.textContent).toContain(String(index + 1).padStart(2, '0'));
    }
    expect(screen.queryByRole('heading', { name: /verified knowledge/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /certifications/i })).not.toBeInTheDocument();
  });

  it('hides the Status metadata until the owner opts in', () => {
    render(<App />);
    const hero = document.querySelector('#top')!;
    expect(hero.textContent).not.toMatch(/open to professional opportunities/i);
    expect(hero.textContent).toContain('Anup Bhandari');
    expect(hero.textContent).toContain('Nepal');
  });

  it('opens the command palette with "/" and Ctrl+K', async () => {
    render(<App />);
    fireEvent.keyDown(document.body, { key: '/', bubbles: true });
    expect(await screen.findByRole('dialog', { name: /command palette/i })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    await waitFor(() => expect(screen.getAllByRole('dialog', { name: /command palette/i }).length).toBeGreaterThan(0));
  });

  it('opens the hidden diagnostics panel after typing "signal"', async () => {
    render(<App />);
    for (const key of 'signal') {
      fireEvent.keyDown(window, { key });
    }
    expect(await screen.findByRole('dialog', { name: /technical readout/i })).toBeInTheDocument();
  });

  it('exposes the neural sculpture nodes as buttons that match sections', () => {
    render(<App />);
    const group = screen.getByRole('group', { name: /interactive section network/i });
    const labels = Array.from(group.querySelectorAll('button')).map((b) => b.getAttribute('data-node'));
    expect(labels).toEqual(['identity', 'intelligence', 'investigations', 'projects', 'journey', 'contact']);
  });
});
