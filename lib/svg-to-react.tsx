import { createElement, type ReactElement } from 'react';

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'defs',
  'linearGradient',
  'radialGradient',
  'pattern',
  'stop',
  'path',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polygon',
  'polyline',
]);

const ATTR_MAP: Record<string, string> = {
  'shape-rendering': 'shapeRendering',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-width': 'strokeWidth',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'clip-rule': 'clipRule',
};

interface ParsedNode {
  tag: string;
  props: Record<string, string>;
  children: ParsedNode[];
}

function parseAttributes(raw: string): Record<string, string> {
  const props: Record<string, string> = {};
  for (const match of raw.matchAll(/([a-zA-Z0-9_:-]+)\s*=\s*"([^"]*)"/g)) {
    const [, rawName, value] = match;
    if (rawName === 'xmlns' || rawName.startsWith('on')) continue;
    const key = ATTR_MAP[rawName] ?? rawName;
    props[key] = value;
  }
  return props;
}

function parseSvgNodes(markup: string): ParsedNode | null {
  const stack: ParsedNode[] = [];
  let root: ParsedNode | null = null;
  const tagPattern = /<\/?([a-zA-Z0-9_-]+)([^>]*?)(\/?)>/g;

  for (const match of markup.matchAll(tagPattern)) {
    const full = match[0];
    const tag = match[1];
    const rawAttrs = match[2] ?? '';
    const selfClosing = match[3] === '/';
    const isClosing = full.startsWith('</');

    if (!ALLOWED_SVG_TAGS.has(tag)) continue;

    if (isClosing) {
      if (stack.length > 0 && stack[stack.length - 1].tag === tag) {
        stack.pop();
      }
      continue;
    }

    const node: ParsedNode = {
      tag,
      props: parseAttributes(rawAttrs),
      children: [],
    };

    if (stack.length > 0) {
      stack[stack.length - 1].children.push(node);
    } else if (tag === 'svg' && !root) {
      root = node;
    }

    if (!selfClosing) {
      stack.push(node);
    }
  }

  return root;
}

function renderParsedNode(node: ParsedNode, key: string): ReactElement {
  const children = node.children.map((child, index) =>
    renderParsedNode(child, `${key}-${child.tag}-${index}`),
  );
  return createElement(node.tag, { ...node.props, key }, ...children);
}

/**
 * Parses static SVG markup from an ornament definition into safe React SVG elements
 * without relying on `dangerouslySetInnerHTML`.
 * @param svgMarkup Static SVG string starting with `<svg ...>`.
 * @returns Rendered React `<svg>` element or `null` when markup is empty or invalid.
 */
export function renderSvgMarkup(svgMarkup: string): ReactElement | null {
  if (!svgMarkup.trim()) return null;
  const root = parseSvgNodes(svgMarkup);
  if (!root) return null;
  return renderParsedNode(root, 'ornament-svg');
}
