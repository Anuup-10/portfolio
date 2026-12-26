import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CommandPalette } from './CommandPalette';
import { portfolio } from '../content/portfolio';
import { getSections } from '../lib/sections';

const SECTIONS = getSections(portfolio);

function setup(open = true) {
  const onClose = vi.fn();
  const onNavigate = vi.fn();
  const onOpenDiagnostics = vi.fn();
  const onNotify = vi.fn();
  const utils = render(
    <CommandPalette
      open={open}
      onClose={onClose}
      sections={SECTIONS}
      onNavigate={onNavigate}
      onOpenDiagnostics={onOpenDiagnostics}
      onNotify={onNotify}
    />,
  );
  return { ...utils, onClose, onNavigate, onOpenDiagnostics, onNotify };
}

describe('CommandPalette', () => {
  it('renders nothing while closed', () => {
    setup(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens as a modal dialog and moves focus to the search input', async () => {
    setup();
    const dialog = screen.getByRole('dialog', { name: /command palette/i });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    await waitFor(() => expect(input).toHaveFocus());
  });

  it('navigates with the /skills alias when Enter is pressed', async () => {
    const { onClose, onNavigate } = setup();
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    fireEvent.change(input, { target: { value: '/skills' } });
    expect(screen.getByRole('option', { name: /my technical ecosystem/i })).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(1);
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => expect(onNavigate).toHaveBeenCalledWith('intelligence'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('runs the /ping easter-egg command', async () => {
    const { onClose, onNotify } = setup();
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    fireEvent.change(input, { target: { value: '/ping' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() =>
      expect(onNotify).toHaveBeenCalledWith('pong — the site is static and fully client-side.'),
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('opens diagnostics for the /signal command', async () => {
    const { onClose, onOpenDiagnostics } = setup();
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    fireEvent.change(input, { target: { value: '/signal' } });
    // "/signal" also matches the "Behind the signal" heading, so the exact alias must rank first.
    const options = screen.getAllByRole('option');
    expect(options[0]).toHaveAccessibleName(/open diagnostics panel/i);
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => expect(onOpenDiagnostics).toHaveBeenCalledTimes(1));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape', async () => {
    const { onClose } = setup();
    await waitFor(() =>
      expect(screen.getByRole('combobox', { name: /search sections and commands/i })).toHaveFocus(),
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows an honest empty state for an unknown query', () => {
    setup();
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    fireEvent.change(input, { target: { value: 'zzzz-nothing' } });
    expect(screen.getByText(/no matches/i)).toBeInTheDocument();
    expect(screen.queryAllByRole('option')).toHaveLength(0);
  });

  it('lists all eight sections plus system commands', () => {
    setup();
    const options = screen.getAllByRole('option');
    // 8 visible sections (incl. Incident Response) + /signal, /whoami, /ping, /help
    expect(options.length).toBe(12);
  });

  it.each(['/ir', '/response'])('navigates to Incident Response via the %s alias', async (alias) => {
    const { onClose, onNavigate } = setup();
    const input = screen.getByRole('combobox', { name: /search sections and commands/i });
    fireEvent.change(input, { target: { value: alias } });
    const options = screen.getAllByRole('option');
    expect(options[0]).toHaveAccessibleName(/from alert to lessons learned/i);
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => expect(onNavigate).toHaveBeenCalledWith('response'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
