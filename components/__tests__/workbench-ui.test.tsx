import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ElementInspector } from '@/components/features/workbench/ElementInspector';
import { ExportBar } from '@/components/features/workbench/ExportBar';
import { PolarityToggle } from '@/components/features/workbench/PolarityToggle';
import { ThemeSelector } from '@/components/features/workbench/ThemeSelector';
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
});
