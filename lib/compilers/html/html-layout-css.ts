import { layoutBaseCss } from './html-layout-base';
import { layoutControlsCss } from './html-layout-controls';

/** Complete standalone layout layer appended after the token stylesheet. */
export function htmlLayoutCss(): string {
  return `${layoutBaseCss()}\n\n${layoutControlsCss()}`;
}
