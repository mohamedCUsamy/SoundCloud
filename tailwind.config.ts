import type { Config } from "tailwindcss";
import { tokens } from "./lib/theme/tokens";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: tokens.colors.surface,
        "surface-dim": tokens.colors["surface-dim"],
        "surface-bright": tokens.colors["surface-bright"],
        "surface-container-lowest": tokens.colors["surface-container-lowest"],
        "surface-container-low": tokens.colors["surface-container-low"],
        "surface-container": tokens.colors["surface-container"],
        "surface-container-high": tokens.colors["surface-container-high"],
        "surface-container-highest": tokens.colors["surface-container-highest"],
        "surface-elevated": tokens.colors["surface-elevated"],
        "surface-variant": tokens.colors["surface-variant"],
        "on-surface": tokens.colors["on-surface"],
        "on-surface-variant": tokens.colors["on-surface-variant"],
        "text-primary": tokens.colors["text-primary"],
        "text-secondary": tokens.colors["text-secondary"],
        primary: tokens.colors.primary,
        "primary-container": tokens.colors["primary-container"],
        "on-primary": tokens.colors["on-primary"],
        "on-primary-container": tokens.colors["on-primary-container"],
        outline: tokens.colors.outline,
        "outline-variant": tokens.colors["outline-variant"],
        border: tokens.colors.border,
        "waveform-active": tokens.colors["waveform-active"],
        "waveform-inactive": tokens.colors["waveform-inactive"],
        error: tokens.colors.error,
        "on-error": tokens.colors["on-error"],
        "link-blue": tokens.colors["link-blue"],
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      fontSize: {
        "display-lg": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-xl": ["48px", { lineHeight: "56px", letterSpacing: "-0.04em", fontWeight: "800" }],
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px" }],
        "body-md": ["14px", { lineHeight: "20px" }],
        "body-sm": ["12px", { lineHeight: "16px" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "600" }],
        "label-bold": ["12px", { lineHeight: "14px", fontWeight: "600" }],
        "label-sm": ["11px", { lineHeight: "14px" }],
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "2px",
        md: "4px",
        lg: "4px",
        xl: "8px",
        full: "9999px",
      },
      maxWidth: { container: tokens.spacing["container-max"] },
      spacing: {
        "player-h": tokens.player.heightDesktop,
        "header-h": "48px",
        "container-max": tokens.spacing["container-max"],
        "margin-desktop": tokens.spacing["margin-desktop"],
        "margin-mobile": tokens.spacing["margin-mobile"],
      },
    },
  },
  plugins: [],
};

export default config;
