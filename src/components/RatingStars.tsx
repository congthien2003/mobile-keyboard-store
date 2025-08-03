import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { formatRatingNumber, formatReviewCount } from "../utils/formatter";
import { AppText } from "./AppText";

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  color?: string;
  showNumber?: boolean;
  style?: any;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  reviewCount,
  size = 14,
  color = "#FFD700",
  showNumber = false,
  style,
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  const stars: React.ReactNode[] = [];

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<Ionicons key={`star-${i}`} name="star" size={size} color={color} />);
  }

  // Add half star if needed
  if (hasHalfStar) {
    stars.push(<Ionicons key="star-half" name="star-half" size={size} color={color} />);
  }

  // Add empty stars to complete 5 stars
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<Ionicons key={`star-empty-${i}`} name="star-outline" size={size} color={color} />);
  }

  return (
    <View style={[styles.container, style]}>
      {stars}
      {showNumber && <AppText style={[styles.ratingText, { color }]}>{formatRatingNumber(rating)}</AppText>}
      {reviewCount && <AppText style={styles.reviewCount}>({formatReviewCount(reviewCount)})</AppText>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
  },
  reviewCount: {
    marginLeft: 4,
    fontSize: 12,
    color: "#6B7280",
  },
});
