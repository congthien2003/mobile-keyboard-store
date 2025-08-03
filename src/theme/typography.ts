// Keyboard E-commerce Typography System
export const typography = {
  // Font families
  fontFamily: {
    regular: "Roboto_400Regular",
    medium: "Roboto_500Medium",
    semiBold: "Roboto_600SemiBold",
    bold: "Roboto_700Bold",
  },

  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
    "6xl": 60,
  },

  // Font weights
  fontWeight: {
    normal: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },

  // Text styles
  text: {
    // Display styles
    display: {
      large: {
        fontSize: 48,
        fontWeight: "700",
        letterSpacing: -0.5,
      },
      medium: {
        fontSize: 36,
        fontWeight: "700",
        letterSpacing: -0.5,
      },
      small: {
        fontSize: 30,
        fontWeight: "700",
        letterSpacing: -0.25,
      },
    },

    // Heading styles
    heading: {
      h1: {
        fontSize: 32,
        fontWeight: "700",
        letterSpacing: -0.25,
      },
      h2: {
        fontSize: 28,
        fontWeight: "600",
        letterSpacing: -0.25,
      },
      h3: {
        fontSize: 24,
        fontWeight: "600",
        letterSpacing: 0,
      },
      h4: {
        fontSize: 20,
        fontWeight: "600",
        letterSpacing: 0,
      },
      h5: {
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0,
      },
      h6: {
        fontSize: 16,
        fontWeight: "600",
        letterSpacing: 0,
      },
    },

    // Body styles
    body: {
      large: {
        fontSize: 18,
        fontWeight: "400",
        letterSpacing: 0,
      },
      medium: {
        fontSize: 16,
        fontWeight: "400",
        letterSpacing: 0,
      },
      small: {
        fontSize: 14,
        fontWeight: "400",
        letterSpacing: 0,
      },
      xs: {
        fontSize: 12,
        fontWeight: "400",
        letterSpacing: 0,
      },
    },

    // Label styles
    label: {
      large: {
        fontSize: 16,
        fontWeight: "500",
        letterSpacing: 0,
      },
      medium: {
        fontSize: 14,
        fontWeight: "500",
        letterSpacing: 0,
      },
      small: {
        fontSize: 12,
        fontWeight: "500",
        letterSpacing: 0,
      },
    },

    // Button styles
    button: {
      large: {
        fontSize: 18,
        fontWeight: "600",
        letterSpacing: 0,
      },
      medium: {
        fontSize: 16,
        fontWeight: "600",
        letterSpacing: 0,
      },
      small: {
        fontSize: 14,
        fontWeight: "600",
        letterSpacing: 0,
      },
    },

    // Caption styles
    caption: {
      large: {
        fontSize: 14,
        fontWeight: "400",
        letterSpacing: 0,
      },
      medium: {
        fontSize: 12,
        fontWeight: "400",
        letterSpacing: 0,
      },
      small: {
        fontSize: 10,
        fontWeight: "400",
        letterSpacing: 0,
      },
    },
  },
} as const;

export type Typography = typeof typography;
