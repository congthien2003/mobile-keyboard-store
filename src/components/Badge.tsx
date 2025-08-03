import React from "react";
import { Animated, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { AppText } from "./AppText";

interface BadgeProps {
  value: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
  color?: string;
  backgroundColor?: string;
  size?: number;
}

export const Badge: React.FC<BadgeProps> = ({
  value,
  style,
  textStyle,
  color = colors.text.inverse,
  backgroundColor = colors.primary[500],
  size = 20,
}) => {
  const scale = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, [value, scale]);

  if (!value || value <= 0) return null;

  return (
    <Animated.View
      style={[
        styles.badge,
        {
          backgroundColor,
          minWidth: size,
          height: size,
          borderRadius: size / 2,
          transform: [{ scale }],
        },
        style,
      ]}
    >
      <AppText
        style={[
          styles.text,
          {
            color,
            fontSize: size * 0.7,
            lineHeight: size,
          },
          textStyle,
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {value > 99 ? "99+" : value}
      </AppText>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -spacing[1],
    right: -spacing[1],
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  text: {
    fontWeight: "700",
    textAlign: "center",
  },
});
