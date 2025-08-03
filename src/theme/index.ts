// Keyboard E-commerce Theme System
import { colors } from "./colors";
import { spacing } from "./spacing";
import { typography } from "./typography";

export { colors, type ColorScheme } from "./colors";
export { spacing, type Spacing } from "./spacing";
export { typography, type Typography } from "./typography";

// Theme object combining all design tokens
export const theme = {
  colors,
  typography,
  spacing,
} as const;

export type Theme = typeof theme;

// Default theme export
export default theme;
