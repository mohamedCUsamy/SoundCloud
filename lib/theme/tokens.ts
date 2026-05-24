/**
 * Sonic Pulse design tokens — lifted from the Stitch project HTML.
 * Exact values used in the Stitch screen designs (#111 background, #333 header
 * variant, #ff5500 primary, etc.). Tailwind + globals.css both read from here.
 */

export const tokens = {
  colors: {
    // Surfaces (dark)
    surface: "#111111",
    "surface-dim": "#111111",
    "surface-bright": "#393939",
    "surface-container-lowest": "#0e0e0e",
    "surface-container-low": "#1c1b1b",
    "surface-container": "#201f1f",
    "surface-container-high": "#222222",
    "surface-container-highest": "#353534",
    "surface-elevated": "#212121",
    "surface-variant": "#353534",

    // Text / on-color
    "on-surface": "#e5e2e1",
    "on-surface-variant": "#e5beb2",
    "text-primary": "#FFFFFF",
    "text-secondary": "#999999",

    // Brand
    primary: "#FF5500",
    "primary-container": "#ff5708",
    "on-primary": "#FFFFFF",
    "on-primary-container": "#511500",

    // Lines
    outline: "#ac897e",
    "outline-variant": "#333333",
    border: "#222222",

    // Waveform
    "waveform-active": "#FF5500",
    "waveform-inactive": "#555555",

    // Status
    error: "#ffb4ab",
    "on-error": "#690005",

    // Links
    "link-blue": "#4099FF",
  },

  typography: {
    "headline-xl": {
      fontFamily: "Inter",
      fontSize: "48px",
      fontWeight: "800",
      lineHeight: "56px",
      letterSpacing: "-0.04em",
    },
    "headline-lg": {
      fontFamily: "Inter",
      fontSize: "32px",
      fontWeight: "700",
      lineHeight: "40px",
      letterSpacing: "-0.02em",
    },
    "headline-md": {
      fontFamily: "Inter",
      fontSize: "24px",
      fontWeight: "700",
      lineHeight: "32px",
    },
    "body-lg": {
      fontFamily: "Inter",
      fontSize: "18px",
      fontWeight: "400",
      lineHeight: "28px",
    },
    "body-md": {
      fontFamily: "Inter",
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "20px",
    },
    "body-sm": {
      fontFamily: "Inter",
      fontSize: "12px",
      fontWeight: "400",
      lineHeight: "16px",
    },
    "label-lg": {
      fontFamily: "Inter",
      fontSize: "14px",
      fontWeight: "600",
      lineHeight: "20px",
    },
    "label-sm": {
      fontFamily: "Inter",
      fontSize: "11px",
      fontWeight: "400",
      lineHeight: "14px",
    },
  },

  spacing: {
    unit: "4px",
    gutter: "24px",
    "margin-mobile": "16px",
    "margin-desktop": "32px",
    "container-max": "1240px",
  },

  radius: {
    sm: "2px",
    DEFAULT: "2px",
    md: "4px",
    lg: "4px",
    xl: "8px",
    full: "9999px",
  },

  player: {
    heightDesktop: "64px",
    heightMobile: "64px",
  },
} as const;
