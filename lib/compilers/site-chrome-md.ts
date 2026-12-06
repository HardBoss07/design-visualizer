/** DESIGN.md section documenting the exported site navbar and footer chrome. */
export function siteChromeDesignSection(): string {
  return `## Site Chrome: Navbar & Footer

Every export ships a token-driven navbar and footer so the aesthetic can frame a
real application, not just a specimen grid.

### Navbar (\`.dv-navbar\`)
- Brand mark uses \`--ds-accent-primary\` with guarded \`--ds-kicker-text\` ink.
- Four navigation items (Overview, Systems, Archive, Specs) use the tab state
  tokens; the active item fills with the accent and adds an underline rule.
- A compact \`⌘K\` search chip and a primary \`Launch\` CTA sit on the right.
- Links collapse at \`1024px\`; the navbar wraps its actions at \`640px\`.

### Footer (\`.dv-footer\`)
- Brand title, short colophon and a live \`ALL SYSTEMS NOMINAL\` status pill.
- Three structured link columns: Architecture, Resources, Governance.
- Bottom legal/version bar (\`v2.4 // TOKEN SPEC\`) with social/action chips.
- Grid collapses 4 → 2 columns at \`1024px\` and 2 → 1 column at \`640px\`.

Both surfaces reuse \`--ds-card-*\`, \`--ds-badge-*\` and \`--ds-button-primary-*\`
geometry so four-corner radii, borders and shadows stay identical to cards.`;
}
