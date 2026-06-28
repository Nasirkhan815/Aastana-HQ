# Motion & Experience System

The Aastana HQ OS Motion System provides standard physics, transitions, and interactions built on top of `framer-motion` and native CSS.

## Motion Principles
- **Fast:** Animations should feel immediate. Transitions rarely exceed 300ms.
- **Smooth:** Avoid linear curves. Always use spring physics or standard cubic-bezier curves for exits.
- **Accessible:** Respect `prefers-reduced-motion` globally. Do not animate if the user has disabled it.
- **Subtle:** UI shouldn't bounce aggressively unless confirming a major destructive or success action.

## Tokens
Motion tokens are stored in `src/shared/config/motion-tokens.ts`.

### Durations
- `fast`: 150ms
- `normal`: 300ms (Default)
- `slow`: 500ms

### Spring Configs
Used via Framer Motion for highly realistic animations:
- `stiff`: `{ stiffness: 400, damping: 30 }` (Hovers, Snappy entries)
- `bouncy`: `{ stiffness: 300, damping: 20 }` (Dialogs, Popovers)
- `gentle`: `{ stiffness: 100, damping: 20 }` (Page Transitions)

## Transition Primitives
Located in `src/shared/components/motion/`:
1. `<Fade>` - Wraps elements in a simple opacity fade.
2. `<Slide>` - Supports `up`, `down`, `left`, `right`.
3. `<Scale>` - Great for badges or small icons popping in.
4. `<Collapse>` - Animates height to/from `0` and `auto`. 
5. `<PageTransition>` - Wraps Next.js Pages to ensure smooth route switching.

## Reduced Motion
In `globals.css`, there is a global overwrite for `@media (prefers-reduced-motion: reduce)`. 
This guarantees all native CSS and Framer Motion transitions run at `0.01ms`, making them effectively instant without breaking React component lifecycle events.
