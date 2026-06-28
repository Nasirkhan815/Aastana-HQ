# Spacing System

Aastana HQ OS relies on a consistent 4px and 8px baseline grid to maintain rhythm. 

## Tokens
| Token | Size (px) | Size (rem) | Usage |
| --- | --- | --- | --- |
| 4 | 4px | 0.25rem | Micro-spacing between related elements (e.g., icon and text). |
| 8 | 8px | 0.5rem | Inner padding for small inputs or buttons. |
| 12 | 12px | 0.75rem | Inner padding for standard inputs or cards. |
| 16 | 16px | 1rem | Default gap between list items, forms, and grid components. |
| 20 | 20px | 1.25rem | Margins between slightly disconnected concepts. |
| 24 | 24px | 1.5rem | Standard padding for large UI surfaces (Cards, Dialogs). |
| 32 | 32px | 2rem | Gap between major structural sections. |
| 40 | 40px | 2.5rem | Large padding for Hero sections or empty states. |
| 48 | 48px | 3rem | Page-level spacing. |
| 64 | 64px | 4rem | Distinct section separators. |
| 80 | 80px | 5rem | Major layout paddings. |
| 96 | 96px | 6rem | Maximum layout paddings. |

## Application
- Do not use arbitrary spacing values (e.g., `11px`, `19px`).
- Stick to the tokens available in the Tailwind utility classes (e.g., `p-4`, `m-8`, `gap-16`).
