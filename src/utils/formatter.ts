/**
 * Utility functions for formatting data
 */

/**
 * Format currency to Vietnamese format
 * @param amount - Amount in VND
 * @param currency - Currency code (default: 'VND')
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number, currency: string = "VND"): string => {
  if (currency === "VND") {
    return `${amount.toLocaleString("vi-VN")} ₫`;
  }

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: currency,
  }).format(amount);
};

/**
 * Format price range for products with variants
 * @param minPrice - Minimum price
 * @param maxPrice - Maximum price
 * @param currency - Currency code (default: 'VND')
 * @returns Formatted price range string
 */
export const formatPriceRange = (minPrice: number, maxPrice: number, currency: string = "VND"): string => {
  if (minPrice === maxPrice) {
    return formatCurrency(minPrice, currency);
  }

  return `${formatCurrency(minPrice, currency)} - ${formatCurrency(maxPrice, currency)}`;
};

/**
 * Get product variant text for display
 * @param variant - Product variant object
 * @param type - Variant type ('text' | 'color')
 * @returns Formatted variant text
 */
export const getProductVariantText = (
  variant: { name: string; price?: number },
  type: "text" | "color" = "text",
): string => {
  if (type === "color") {
    return variant.name;
  }

  if (variant.price) {
    return `${variant.name} (+${formatCurrency(variant.price)})`;
  }

  return variant.name;
};

/**
 * Format review count to display string
 * @param count - Review count
 * @returns Formatted review count string
 */
export const formatReviewCount = (count: number): string => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

/**
 * Format rating number to display string
 * @param rating - Rating value (0-5)
 * @returns Formatted rating string
 */
export const formatRatingNumber = (rating: number): string => {
  return rating.toFixed(1);
};

/**
 * Format discount percentage
 * @param originalPrice - Original price
 * @param currentPrice - Current price
 * @returns Discount percentage string
 */
export const formatDiscount = (originalPrice: number, currentPrice: number): string => {
  if (originalPrice <= currentPrice) {
    return "";
  }

  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  return `-${discount}%`;
};

/**
 * Format date to Vietnamese format
 * @param date - Date object or string
 * @returns Formatted date string
 */
export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  return dateObj.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/**
 * Format relative time (e.g., "2 giờ trước")
 * @param date - Date object or string
 * @returns Relative time string
 */
export const formatRelativeTime = (date: Date | string): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Vừa xong";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} phút trước`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} giờ trước`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} ngày trước`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} tuần trước`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} tháng trước`;
  }

  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} năm trước`;
};
