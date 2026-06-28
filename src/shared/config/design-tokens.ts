/**
 * Design Tokens
 * Single source of truth for global UI styling metrics.
 * Values mapped to the CSS custom properties in globals.css
 */

export const designTokens = {
  colors: {
    brand: {
      primary: "var(--primary)",
      secondary: "var(--secondary)",
      accent: "var(--accent)",
    },
    semantic: {
      success: "var(--success)",
      warning: "var(--warning)",
      error: "var(--error)",
      info: "var(--info)",
    },
    background: {
      canvas: "var(--canvas)",
      surface: "var(--surface)",
      elevated: "var(--surface-elevated)",
      sidebar: "var(--sidebar)",
      header: "var(--header)",
      card: "var(--card)",
      dialog: "var(--dialog)",
    },
    text: {
      primary: "var(--text-primary)",
      secondary: "var(--text-secondary)",
      muted: "var(--text-muted)",
      disabled: "var(--text-disabled)",
      inverse: "var(--text-inverse)",
    },
    border: {
      default: "var(--border-default)",
      strong: "var(--border-strong)",
      subtle: "var(--border-subtle)",
      focus: "var(--focus)",
    },
  },
  spacing: {
    4: "0.25rem",
    8: "0.5rem",
    12: "0.75rem",
    16: "1rem",
    20: "1.25rem",
    24: "1.5rem",
    32: "2rem",
    40: "2.5rem",
    48: "3rem",
    64: "4rem",
    80: "5rem",
    96: "6rem",
  },
  borderRadius: {
    xs: "var(--radius-xs)",
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
    full: "var(--radius-full)",
  },
  shadows: {
    xs: "var(--shadow-xs)",
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
    xl: "var(--shadow-xl)",
  },
  typography: {
    fontFamily: {
      sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      heading: ["var(--font-playfair-display)", "Georgia", "serif"],
      mono: ["var(--font-geist-mono)", "monospace"],
      nastaliq: ["var(--font-noto-nastaliq)", "serif"],
    },
    fontSize: {
      display: ["3.75rem", { lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.02em" }],
      h1: ["3rem", { lineHeight: "1.2", fontWeight: "700", letterSpacing: "-0.02em" }],
      h2: ["2.25rem", { lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.01em" }],
      h3: ["1.875rem", { lineHeight: "1.3", fontWeight: "600" }],
      h4: ["1.5rem", { lineHeight: "1.4", fontWeight: "600" }],
      bodyLarge: ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
      body: ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
      bodySmall: ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
      caption: ["0.75rem", { lineHeight: "1.5", fontWeight: "400" }],
      label: ["0.875rem", { lineHeight: "1", fontWeight: "500" }],
      code: ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
    },
  },
  zIndex: {
    dropdown: "var(--z-dropdown)",
    popover: "var(--z-popover)",
    modal: "var(--z-modal)",
    toast: "var(--z-toast)",
    tooltip: "var(--z-tooltip)",
  },
  motion: {
    fast: "100ms",
    normal: "200ms",
    slow: "300ms",
  },
}
