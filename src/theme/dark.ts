import { Theme } from "./types";
import { defaultTheme } from "./default";

export const darkTheme: Theme = {
  colors: {
    background: "#09090b",
    foreground: "#ffffff",

    primary: {
      50: "#0c4a6e",
      100: "#075985",
      200: "#0369a1",
      300: "#0284c7",
      400: "#0ea5e9",

      500: "#3b82f6",
      600: "#7dd3fc",
      700: "#bae6fd",
      800: "#e0f2fe",
      900: "#f0f9ff",
    },

    secondary: {
      50: "#1c2943",
      100: "#233451",
      200: "#2b4262",
      300: "#365379",
      400: "#476b96",
      500: "#7790b2",
      600: "#a4b5cd",
      700: "#d2dbe8",
      800: "#e9eef5",
      900: "#f4f7fb",
    },

    muted: {
      50: "#1c2943",
      100: "#233451",
      200: "#2b4262",
      background: "#1c2943",
    },

    accent: {
      50: "#1c2943",
      100: "#233451",
      200: "#2b4262",
      background: "#1c2943",
    },

    destructive: {
      50: "#450a0a",
      100: "#7f1d1d",
      500: "#ef4444",
      600: "#dc2626",
    },

    neutral: {
      50: "#171717",
      100: "#262626",
      200: "#404040",
      300: "#525252",
      400: "#737373",
      500: "#d4d4d4",
      600: "#e5e5e5",
      700: "#f5f5f5",
      800: "#fafafa",
      900: "#ffffff",
    },

    border: "#233451",
    input: "#233451",
    ring: "#38bdf8",

    success: {
      50: "#052e16",
      500: "#22c55e",
      600: "#16a34a",
    },

    warning: {
      50: "#451a03",
      500: "#f59e0b",
      600: "#d97706",
    },
  },
  spacing: defaultTheme.spacing,
  typography: defaultTheme.typography,
  borderRadius: defaultTheme.borderRadius,
};
