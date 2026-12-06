/** DESIGN.md section documenting the exported site navbar and footer chrome. */
export function siteChromeDesignSection(): string {
  return `## Site Chrome: Navbar & Footer

Every export ships a token-driven navbar (\`.dv-navbar\`) and footer
(\`.dv-footer\`). Both reuse card geometry through \`--ds-card-*\` / \`--ds-comp-*\`
and share one border, radius, shadow and corner-shape declaration.

- Navbar: brand mark, four tab-style links, a \`⌘K\` search chip and a primary CTA.
- Footer: brand colophon, live status pill, three link columns and social chips.
- Links collapse at \`1024px\`; the navbar wraps its actions and the footer
  stacks its columns at \`640px\`.`;
}
