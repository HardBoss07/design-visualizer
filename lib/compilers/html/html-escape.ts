const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Strict entity escaping for text nodes and attribute values. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ENTITIES[character] ?? character);
}

/**
 * Escape HTML special characters inside attribute values.
 *
 * @param value Raw attribute string.
 * @returns Entity-escaped attribute string.
 */
export function escapeAttr(value: string): string {
  return escapeHtml(value);
}
