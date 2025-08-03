import React from "react";
import { Animated, Pressable, StyleSheet, TextStyle, View, ViewStyle } from "react-native";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { AppText } from "./AppText";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  style?: ViewStyle;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  size?: number;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  min = 1,
  max = 99,
  onChange,
  style,
  buttonStyle,
  textStyle,
  size = 36,
}) => {
  const scale = React.useRef(new Animated.Value(1)).current;

  const handlePress = (type: "inc" | "dec") => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    if (type === "inc" && value < max) {
      onChange(value + 1);
    } else if (type === "dec" && value > min) {
      onChange(value - 1);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Pressable
        style={[
          styles.button,
          buttonStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
        onPress={() => handlePress("dec")}
        disabled={value <= min}
        android_ripple={{ color: colors.background.tertiary }}
      >
        <AppText
          style={[
            styles.icon,
            {
              fontSize: size * 0.7,
              color: value <= min ? colors.text.tertiary : colors.text.primary,
            },
          ]}
        >
          -
        </AppText>
      </Pressable>

      <Animated.View style={{ transform: [{ scale }] }}>
        <AppText style={[styles.value, { fontSize: size * 0.6 }, textStyle]}>{value}</AppText>
      </Animated.View>

      <Pressable
        style={[
          styles.button,
          buttonStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
        onPress={() => handlePress("inc")}
        disabled={value >= max}
        android_ripple={{ color: colors.background.tertiary }}
      >
        <AppText
          style={[
            styles.icon,
            {
              fontSize: size * 0.7,
              color: value >= max ? colors.text.tertiary : colors.text.primary,
            },
          ]}
        >
          +
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  button: {
    backgroundColor: colors.background.secondary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  icon: {
    fontWeight: "600",
    textAlign: "center",
  },
  value: {
    fontWeight: "600",
    textAlign: "center",
    minWidth: 30,
  },
});
