# Best Practices

## Semantic Tokens over Hardcoded Values
Never use raw hex colors or arbitrary Tailwind classes (e.g., `bg-[#ff0000]` or `text-blue-500`).
Always use the semantic tokens defined in `globals.css` and `design-tokens.ts`:
- **Correct:** `bg-primary text-primary-foreground`
- **Incorrect:** `bg-blue-600 text-white`

## Responsive Design
Aastana HQ OS is mobile-first.
- Base classes apply to mobile (e.g., `p-4`).
- Use breakpoints to scale up (e.g., `p-4 md:p-6 lg:p-8`).

## Component Composition
Prefer composing smaller components to build complex UI.
- Use `Stack` for vertical spacing.
- Use `Inline` for horizontal spacing.
- Do not add arbitrary margins inside custom components; handle spacing via the parent layout primitive.

## Accessibility
- Always add `aria-label` to icon-only buttons.
- Use `<Label>` components connected via `htmlFor` to form inputs.
- Ensure keyboard focus is visible (powered by the `focus:ring` utilities globally configured).
