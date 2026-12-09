'use client';

/**
 * Props for the immune workbench `ImmuneInput` text field atom.
 */
export interface ImmuneInputProps {
  /** Controlled input value. */
  value: string;
  /** Change callback receiving the updated string value. */
  onChange: (value: string) => void;
  /** Accessible ARIA label. */
  ariaLabel: string;
  /** Optional placeholder text. */
  placeholder?: string;
  /** Input type (`'text'` or `'search'`). */
  type?: 'text' | 'search';
}

/**
 * Fixed-style dark-workbench text/search input isolated from preview CSS custom properties.
 * @param props Controlled value, change handler, label, placeholder, and type.
 * @returns Styled `<input>` element.
 */
export function ImmuneInput({
  value,
  onChange,
  ariaLabel,
  placeholder,
  type = 'text',
}: ImmuneInputProps) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
      className="h-8 w-full rounded-md border border-white/10 bg-slate-950/70 px-2 text-xs text-slate-100 outline-none placeholder:text-slate-600 focus:border-sky-400"
    />
  );
}
