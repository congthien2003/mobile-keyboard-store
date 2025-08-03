// Keyboard E-commerce Spacing System
export const spacing = {
  // Base spacing units (4px grid system)
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384,

  // Semantic spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
  "4xl": 96,

  // Component specific spacing
  component: {
    // Button spacing
    button: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      paddingHorizontalLarge: 24,
      paddingVerticalLarge: 16,
      paddingHorizontalSmall: 12,
      paddingVerticalSmall: 8,
    },

    // Card spacing
    card: {
      padding: 16,
      paddingLarge: 24,
      paddingSmall: 12,
      margin: 8,
      marginLarge: 16,
      marginSmall: 4,
    },

    // Input spacing
    input: {
      paddingHorizontal: 12,
      paddingVertical: 12,
      paddingHorizontalLarge: 16,
      paddingVerticalLarge: 16,
      paddingHorizontalSmall: 8,
      paddingVerticalSmall: 8,
    },

    // List item spacing
    listItem: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      paddingHorizontalLarge: 24,
      paddingVerticalLarge: 16,
    },

    // Modal spacing
    modal: {
      padding: 24,
      paddingLarge: 32,
      paddingSmall: 16,
      margin: 16,
      marginLarge: 24,
      marginSmall: 8,
    },

    // Section spacing
    section: {
      paddingHorizontal: 16,
      paddingVertical: 24,
      paddingHorizontalLarge: 24,
      paddingVerticalLarge: 32,
      paddingHorizontalSmall: 12,
      paddingVerticalSmall: 16,
    },
  },

  // Layout spacing
  layout: {
    // Screen margins
    screen: {
      horizontal: 16,
      horizontalLarge: 24,
      horizontalSmall: 12,
      vertical: 16,
      verticalLarge: 24,
      verticalSmall: 12,
    },

    // Header spacing
    header: {
      height: 56,
      heightLarge: 64,
      heightSmall: 48,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },

    // Tab bar spacing
    tabBar: {
      height: 56,
      heightLarge: 64,
      heightSmall: 48,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },

    // Bottom sheet spacing
    bottomSheet: {
      padding: 24,
      paddingLarge: 32,
      paddingSmall: 16,
      handleHeight: 4,
      handleWidth: 40,
    },
  },

  // Border radius
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    "2xl": 24,
    "3xl": 32,
    full: 9999,
  },

  // Border width
  borderWidth: {
    none: 0,
    thin: 1,
    medium: 2,
    thick: 3,
  },
} as const;

export type Spacing = typeof spacing;
