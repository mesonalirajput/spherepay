import { Theme } from "./types";

export const defaultTheme: Theme = {
  colors: {
    background: "#ffffff",
    foreground: "#020817",

    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6", // New primary blue
      600: "#1d4ed8",
      700: "#1e40af",
      800: "#1e3a8a",
      900: "#1e3a8a",
    },

    secondary: {
      50: "#f4f7fb",
      100: "#e9eef5",
      200: "#d2dbe8",
      300: "#a4b5cd",
      400: "#7790b2",
      500: "#476b96",
      600: "#365379",
      700: "#2b4262",
      800: "#233451",
      900: "#1c2943",
    },

    muted: {
      50: "#f4f7fb",
      100: "#e9eef5",
      200: "#d2dbe8",
      background: "#f4f7fb",
    },

    accent: {
      50: "#f4f7fb",
      100: "#e9eef5",
      200: "#d2dbe8",
      background: "#f4f7fb",
    },

    destructive: {
      50: "#fff1f2",
      100: "#ffe4e6",
      500: "#ef4444",
      600: "#dc2626",
    },

    // Keep existing neutral, success, warning colors
    neutral: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
    },

    border: "#e2e8f0",
    input: "#e2e8f0",
    ring: "#0f76ff",
    success: {
      50: "#f0fdf4",
      500: "#22c55e",
      600: "#16a34a",
    },
    warning: {
      50: "#fffbeb",
      500: "#f59e0b",
      600: "#d97706",
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 24,
    },
    weights: {
      regular: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
  },
  borderRadius: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
  },
};
