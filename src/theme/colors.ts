// Keyboard E-commerce Theme Colors
export const colors = {
  primary: {
    50: "#f0f9ff",
    100: "#e0f2fe",
    200: "#bae6fd",
    300: "#7dd3fc",
    400: "#38bdf8",
    500: "#0ea5e9", // Main primary color
    600: "#0284c7",
    700: "#0369a1",
    800: "#075985",
    900: "#0c4a6e",
  },
  secondary: {
    50: "#fdf4ff",
    100: "#fae8ff",
    200: "#f5d0fe",
    300: "#f0abfc",
    400: "#e879f9",
    500: "#d946ef",
    600: "#c026d3",
    700: "#a21caf",
    800: "#86198f",
    900: "#701a75",
  },
  background: {
    primary: "#f8fafc", // Light gray background
    secondary: "#ffffff", // White cards
    tertiary: "#f1f5f9", // Subtle gray
    accent: "#e0f2fe", // Light blue accent
  },
  text: {
    primary: "#1e293b", // Dark slate
    secondary: "#64748b", // Medium slate
    tertiary: "#94a3b8", // Light slate
    inverse: "#ffffff", // White text
    accent: "#0ea5e9", // Primary blue
  },
  border: {
    light: "#e2e8f0", // Light gray border
    medium: "#cbd5e1", // Medium gray border
    dark: "#94a3b8", // Dark gray border
    accent: "#0ea5e9", // Primary blue border
  },
  status: {
    success: "#10b981", // Green
    error: "#ef4444", // Red
    warning: "#f59e0b", // Amber
    info: "#3b82f6", // Blue
  },
  gradient: {
    primary: ["#0ea5e9", "#0284c7"], // Blue gradient
    secondary: ["#d946ef", "#a21caf"], // Purple gradient
    success: ["#10b981", "#059669"], // Green gradient
    warm: ["#f59e0b", "#d97706"], // Orange gradient
  },
  shadow: {
    light: "rgba(0, 0, 0, 0.05)",
    medium: "rgba(0, 0, 0, 0.1)",
    dark: "rgba(0, 0, 0, 0.15)",
  },
} as const;

export type ColorScheme = typeof colors;
