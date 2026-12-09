import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderSvgMarkup } from '@/lib/svg-to-react';

const markup =
  '<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg" class="mark" aria-label="test" data-id="x"><text x="1" y="2" font-family="monospace" font-size="7" font-weight="700" text-anchor="middle" dominant-baseline="central" letter-spacing="1" stroke-width="1" flood-color="#000" flood-opacity="0.5" stop-color="#fff">A</text></svg>';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('renderSvgMarkup', () => {
  it('maps kebab-case SVG attributes without React DOM warnings', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const element = renderSvgMarkup(markup);
    expect(element).not.toBeNull();
    if (!element) {
      throw new Error('Expected SVG markup to render a React element');
    }
    const html = renderToStaticMarkup(element);

    expect(error).not.toHaveBeenCalled();
    expect(html).toContain('class="mark"');
    expect(html).toContain('aria-label="test"');
    expect(html).toContain('data-id="x"');
  });

  it('converts inline style strings into React style objects', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const element = renderSvgMarkup(
      '<svg viewBox="0 0 10 10"><g style="mix-blend-mode:multiply;stroke-width:2"><rect width="10" height="10"/></g></svg>',
    );
    if (!element) {
      throw new Error('Expected SVG markup to render a React element');
    }
    const html = renderToStaticMarkup(element);

    expect(error).not.toHaveBeenCalled();
    expect(html).toContain('style="mix-blend-mode:multiply;stroke-width:2"');
  });
});
