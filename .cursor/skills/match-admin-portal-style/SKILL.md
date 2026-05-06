---
name: match-admin-portal-style
description: >-
  Generate Figma UI that matches Abdelrahman's Admin Portal design style.
  Use when creating or editing screens in Figma, writing to Figma via
  use_figma, generating admin dashboards, tables, forms, modals, or any
  UI that should match the Admin Portal visual language.
---

# Match Admin Portal Style

Ensures every Figma screen you generate looks like it was designed by the
same person who created the canonical Admin Portal reference.

## Canonical Reference

**Always inspect this page before generating any screen:**

```
File:    Admin-Portal--Review
URL:     https://www.figma.com/design/YlKjGcy13K2IgQyQEm16nJ/Admin-Portal--Review-?node-id=1775-361
```

Use `get_design_context` (fileKey `YlKjGcy13K2IgQyQEm16nJ`, nodeId `1775:361`)
to pull layout, components, and a screenshot of the reference page.

## Workflow

For every new screen or section:

1. **Inspect the reference** — call `get_design_context` on the canonical
   node above. Analyze:
   - Layout patterns (sidebar + content, header bar, breadcrumbs)
   - Spacing rhythm (padding, gaps, section margins)
   - Typography hierarchy (headings, body, labels, captions)
   - Table structure (column density, row height, cell padding)
   - Card style (radius, shadow, padding, header treatment)
   - Filter / search patterns (placement, input style, chip filters)
   - Modal / drawer structure (overlay, width, header, footer actions)
   - Visual density level (compact enterprise, not spacious consumer)

2. **Find the 2–3 closest matching screens** in the reference file.
   Use `get_screenshot` if needed to visually compare.

3. **Explain which patterns you will reuse** before building anything.

4. **Build one screen or section at a time** — never batch multiple
   screens in a single pass.

5. **Self-critique** — after building, compare your output against the
   reference. Fix any mismatch in taste, spacing, or hierarchy before
   moving on.

## Design Principles

- Match Abdelrahman's existing taste — calm, premium, highly structured
  enterprise feel.
- Strong hierarchy, clean spacing, low visual noise.
- Functional and credible, never "dribbblified."
- Prefer consistency over novelty.
- Favor clarity and operational efficiency over decoration.

## Reuse Rules

**Always reuse from the reference:**
- Same layout structure (sidebar width, content area proportions)
- Same component patterns (table rows, card headers, form groups)
- Same visual hierarchy (size/weight ratios, color emphasis)
- Same density level as the closest matching reference screen
- Same spacing rhythm (do not invent new spacing values)

**Always prefer existing assets:**
- Search for existing components first (`search_design_system`)
- Use published components, variants, styles, and variables
- Bind variables to properties instead of hardcoding values
- Use auto layout everywhere

## Avoid

- Creating new visual styles that don't exist in the reference
- Generic AI dashboard layouts
- Decorative elements (gradients, oversized icons, trendy empty visuals)
- Random badge/chip styling not present in the reference
- Mixed spacing systems within the same screen
- Excessive borders or shadows beyond what the reference uses
- Playful consumer-style layouts for enterprise admin screens
- Raw primitives when a reusable component already exists

## Quality Check

Before finishing any screen, verify:

- [ ] Layout matches the closest reference screen
- [ ] Spacing rhythm is consistent with the reference
- [ ] Typography hierarchy follows the same scale
- [ ] Components are sourced from the design system (not recreated)
- [ ] No visual motifs absent from the canonical reference
- [ ] Action placement (buttons, filters) aligns with reference patterns
- [ ] Density feels identical to the reference, not more spacious

## Output Goal

The result should feel like it was designed by the same designer who
created the reference page — same taste, hierarchy, spacing logic, and
enterprise visual language.
