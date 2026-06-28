# Components Overview

The Aastana Design System leverages Shadcn UI as an underlying primitive architecture, heavily styled with custom tokens to fit a premium SaaS aesthetic.

## Principles
1. **Accessibility First:** Radix UI primitives guarantee keyboard navigation, focus management, and ARIA attributes out-of-the-box.
2. **Theme Agnostic:** All components render correctly in both light and dark mode automatically by leveraging standard CSS variables.
3. **Composition:** Build complex UIs by composing smaller components (e.g., `Card` > `CardHeader` > `CardTitle`).

## Categories
- **Layout:** `Container`, `Page`, `Section`, `Stack`, `Inline`, `Grid`, `Center`, `Spacer`
- **Buttons:** Support for icons, loading states, and multiple sizes.
- **Inputs:** Accessible form controls integrated closely with `react-hook-form`.
- **Surfaces:** Floating and layered components like Dialogs, Popovers, and Drawers.
- **Data Display:** Tables and Key-Value pairs for dense data presentation.
