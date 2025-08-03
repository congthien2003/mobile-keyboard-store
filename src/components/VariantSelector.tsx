import React from "react";
import { Pressable, StyleSheet, TextStyle, View, ViewStyle } from "react-native";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import type { ProductVariant } from "../utils/fakeApi";
import { AppText } from "./AppText";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedId: string;
  onSelect: (variant: ProductVariant) => void;
  style?: ViewStyle;
  itemStyle?: ViewStyle;
  textStyle?: TextStyle;
  type?: "text" | "color";
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  selectedId,
  onSelect,
  style,
  itemStyle,
  textStyle,
  type = "text",
}) => {
  return (
    <View style={[styles.container, style]}>
      {variants.map((variant) => {
        const isSelected = variant.id === selectedId;
        return (
          <Pressable
            key={variant.id}
            style={[
              styles.item,
              itemStyle,
              isSelected && styles.selected,
              isSelected && { borderColor: colors.primary[500], backgroundColor: colors.primary[50] },
            ]}
            onPress={() => onSelect(variant)}
            android_ripple={{ color: colors.primary[100] }}
          >
            {type === "color" ? (
              <View
                style={[
                  styles.colorCircle,
                  {
                    backgroundColor: variant.name,
                    borderColor: isSelected ? colors.primary[500] : colors.border.light,
                  },
                ]}
              />
            ) : (
              <AppText
                style={[styles.text, textStyle, isSelected && { color: colors.primary[600], fontWeight: "700" }]}
              >
                {variant.name}
              </AppText>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
    alignItems: "center",
  },
  item: {
    minWidth: 48,
    minHeight: 36,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: spacing[2],
    borderWidth: 1,
    borderColor: colors.border.light,
    backgroundColor: colors.background.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing[2],
    marginBottom: spacing[2],
  },
  selected: {
    borderWidth: 2,
    elevation: 2,
  },
  text: {
    fontSize: 16,
    color: colors.text.primary,
    fontWeight: "500",
  },
  colorCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    margin: 2,
  },
});
