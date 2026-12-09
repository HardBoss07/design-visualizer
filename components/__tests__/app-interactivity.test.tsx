import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Home from '@/app/page';

describe('full workbench app interactivity under opaque iframe origin', () => {
  const originalLocation = window.location;
  let writeTextMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    Object.defineProperty(window, 'location', {
      configurable: true,
      value: {
        href: 'about:srcdoc',
        origin: 'null',
        protocol: 'about:',
        host: '',
        hostname: '',
        pathname: 'srcdoc',
        search: '',
        hash: '',
      },
    });

    vi.spyOn(window.history, 'replaceState').mockImplementation(() => {
      throw new DOMException('Blocked in sandboxed iframe', 'SecurityError');
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation,
    });
  });

  it('responds to preset selection, random theme, polarity, ornaments, and export/copy clicks', async () => {
    const { container } = render(<Home />);

    const stage = container.querySelector('.ds-stage') as HTMLElement | null;
    expect(stage).not.toBeNull();
    const initialBg = stage?.style.getPropertyValue('--ds-bg-page');
    expect(initialBg).toBeTruthy();

    // 1. Select a different preset (Windows 95 Classic, which also mounts a stage ornament)
    const win95Button = screen.getByRole('button', { name: /Windows 95/i });
    fireEvent.click(win95Button);

    expect(win95Button).toHaveAttribute('aria-current', 'true');
    expect(screen.getByText(/Windows 95 Classic/i)).toBeInTheDocument();
    const win95Bg = stage?.style.getPropertyValue('--ds-bg-page');
    expect(win95Bg).not.toBe(initialBg);

    const ornamentLayer = container.querySelector('.dv-ornament') as HTMLElement | null;
    expect(ornamentLayer).not.toBeNull();
    expect(ornamentLayer).toHaveClass('pointer-events-none');

    // 2. Toggle ornaments OFF and back ON via the sticky StageStatusBar button
    const ornamentsToggle = screen.getByRole('button', { name: /^Ornaments: ON$/i });
    fireEvent.click(ornamentsToggle);
    expect(screen.getByRole('button', { name: /^Ornaments: OFF$/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(container.querySelector('.dv-ornament')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /^Ornaments: OFF$/i }));
    expect(screen.getByRole('button', { name: /^Ornaments: ON$/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(container.querySelector('.dv-ornament')).not.toBeNull();

    // 3. Toggle light/dark polarity
    fireEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(screen.getByText(/DARK POLARITY/i)).toBeInTheDocument();
    const darkBg = stage?.style.getPropertyValue('--ds-bg-page');
    expect(darkBg).not.toBe(win95Bg);

    fireEvent.click(screen.getByRole('button', { name: 'Light' }));
    expect(screen.getByText(/LIGHT POLARITY/i)).toBeInTheDocument();

    // 4. Click Generate Random Aesthetic
    fireEvent.click(screen.getByRole('button', { name: /Generate Random Aesthetic/i }));
    expect(screen.getByText('RANDOM')).toBeInTheDocument();
    const randomBg = stage?.style.getPropertyValue('--ds-bg-page');
    expect(randomBg).toBeTruthy();

    // 5. Click an export/copy action and Share link under opaque origin
    fireEvent.click(screen.getByRole('button', { name: /Copy CSS Stylesheet source/i }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledTimes(1);
    });
    expect(writeTextMock.mock.calls[0]?.[0]).toContain(':root');
    expect(screen.getByText('Copied style.css')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledTimes(2);
    });
    const shareUrl = String(writeTextMock.mock.calls[1]?.[0]);
    expect(shareUrl).toMatch(/^\/\?style=random-[a-z0-9]{10}&mode=/);
    expect(shareUrl).not.toContain('srcdoc');
  }, 15000);
});
