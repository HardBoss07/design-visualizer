import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Home from '@/app/page';
import { ElementInspector } from '@/components/features/workbench/ElementInspector';
import { ExportBar } from '@/components/features/workbench/ExportBar';
import { PolarityToggle } from '@/components/features/workbench/PolarityToggle';
import { ThemeSelector } from '@/components/features/workbench/ThemeSelector';
import {
  SIDEBAR_DEFAULT_WIDTH,
  SIDEBAR_MAX_WIDTH,
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_WIDTH_STORAGE_KEY,
} from '@/hooks/useWorkbenchShell';
import { useWorkbench, WorkbenchProvider } from '@/store/workbench-context';

function InspectorTrigger() {
  const { inspectElement } = useWorkbench();
  return (
    <button type="button" onClick={() => inspectElement('heroHeader')}>
      Inspect Hero Target
    </button>
  );
}

describe('workbench UI components', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
    window.localStorage.clear();
  });

  it('filters presets in ThemeSelector and selects a matching aesthetic', () => {
    render(
      <WorkbenchProvider>
        <ThemeSelector />
      </WorkbenchProvider>,
    );

    const searchInput = screen.getByLabelText('Search presets');
    fireEvent.change(searchInput, { target: { value: 'bauhaus' } });
    const bauhausButtons = screen.getAllByRole('button', { name: /bauhaus/i });
    expect(bauhausButtons.length).toBeGreaterThan(0);

    fireEvent.click(bauhausButtons[0]);
    expect(bauhausButtons[0]).toHaveAttribute('aria-current', 'true');

    fireEvent.change(searchInput, { target: { value: 'zzzz-no-preset-match' } });
    expect(screen.getByText('No styles match.')).toBeInTheDocument();
  });

  it('toggles polarity and exposes reset when inverted from authored polarity', () => {
    render(
      <WorkbenchProvider>
        <PolarityToggle />
      </WorkbenchProvider>,
    );

    expect(screen.queryByTitle('Restore authored polarity')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(screen.getByTitle('Restore authored polarity')).toBeInTheDocument();

    fireEvent.click(screen.getByTitle('Restore authored polarity'));
    expect(screen.queryByTitle('Restore authored polarity')).not.toBeInTheDocument();
  });

  it('copies a shareable URL and toggles export flags in ExportBar', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(
      <WorkbenchProvider>
        <ExportBar />
      </WorkbenchProvider>,
    );

    const polarityToggle = screen.getByRole('button', { name: /Polarity: BOTH/i });
    fireEvent.click(polarityToggle);
    expect(screen.getByRole('button', { name: /Polarity: ACTIVE ONLY/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ornaments:/i }));
    expect(screen.getByRole('button', { name: /Ornaments: OFF/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(writeText.mock.calls[0]?.[0]).toContain('ornaments=off');
  });

  it('transitions ElementInspector from empty state to editing the selected stage target', () => {
    render(
      <WorkbenchProvider>
        <InspectorTrigger />
        <ElementInspector />
      </WorkbenchProvider>,
    );

    expect(screen.getByText('NO ELEMENT SELECTED')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Inspect Hero Target' }));
    expect(screen.queryByText('NO ELEMENT SELECTED')).not.toBeInTheDocument();
    expect(screen.getByText('Hero Header')).toBeInTheDocument();
  });

  it('resizes the sidebar within bounds, persists the width, and resets on double-click', async () => {
    const { container } = render(<Home />);
    const handle = screen.getByRole('separator', { name: 'Resize inspector sidebar' });
    const aside = container.querySelector('aside') as HTMLElement;

    fireEvent.pointerDown(handle, { clientX: 400 });
    fireEvent.pointerMove(window, { clientX: 470 });
    fireEvent.pointerUp(window);
    await waitFor(() => {
      expect(aside.style.getPropertyValue('--dv-sidebar-w')).toBe(
        `${SIDEBAR_DEFAULT_WIDTH + 70}px`,
      );
    });
    expect(window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY)).toBe(
      String(SIDEBAR_DEFAULT_WIDTH + 70),
    );

    fireEvent.pointerDown(handle, { clientX: 400 });
    fireEvent.pointerMove(window, { clientX: 5000 });
    fireEvent.pointerUp(window);
    await waitFor(() => {
      expect(aside.style.getPropertyValue('--dv-sidebar-w')).toBe(`${SIDEBAR_MAX_WIDTH}px`);
    });

    fireEvent.pointerDown(handle, { clientX: 400 });
    fireEvent.pointerMove(window, { clientX: -5000 });
    fireEvent.pointerUp(window);
    await waitFor(() => {
      expect(aside.style.getPropertyValue('--dv-sidebar-w')).toBe(`${SIDEBAR_MIN_WIDTH}px`);
    });

    fireEvent.doubleClick(handle);
    await waitFor(() => {
      expect(aside.style.getPropertyValue('--dv-sidebar-w')).toBe(`${SIDEBAR_DEFAULT_WIDTH}px`);
    });
    expect(window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY)).toBe(
      String(SIDEBAR_DEFAULT_WIDTH),
    );
  });

  it('restores a persisted sidebar width on mount', async () => {
    window.localStorage.setItem(SIDEBAR_WIDTH_STORAGE_KEY, '430');
    const { container } = render(<Home />);
    const aside = container.querySelector('aside') as HTMLElement;

    await waitFor(() => {
      expect(aside.style.getPropertyValue('--dv-sidebar-w')).toBe('430px');
    });
  });

  it('enters fullscreen preview hiding workbench chrome and exits on Escape', () => {
    const { container } = render(<Home />);

    fireEvent.click(screen.getByRole('button', { name: 'Toggle fullscreen preview' }));

    const root = container.querySelector('[data-fullscreen="true"]') as HTMLElement;
    expect(root).not.toBeNull();
    expect(container.querySelector('aside')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Share' })).toBeNull();
    expect(screen.queryByText(/AESTHETICS · TOKEN ENGINE/)).toBeNull();

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(container.querySelector('[data-fullscreen="true"]')).toBeNull();
    expect(container.querySelector('aside')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Toggle fullscreen preview' })).toBeInTheDocument();
  });
});
