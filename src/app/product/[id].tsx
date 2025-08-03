import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "../../components/AppText";
import { ImageCarousel, QuantitySelector, VariantSelector } from "../../components/common";
import { useToast } from "../../contexts/ToastContext";
import { useCartStore } from "../../stores/cartStore";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import type { Product, ProductVariant } from "../../utils/fakeApi";
import { getMockProductById } from "../../utils/fakeApi";
import { formatCurrency } from "../../utils/formatter";

const { width: screenWidth } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCartStore();
  const { showToast } = useToast();

  const [product, setProduct] = React.useState<Product | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedVariant, setSelectedVariant] = React.useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = React.useState(1);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loadProduct = async () => {
      try {
        const productData = await getMockProductById(id);
        if (productData) {
          setProduct(productData);
          // Set default variant
          if (productData.variants && productData.variants.length > 0) {
            setSelectedVariant(productData.variants[0]);
          }
        } else {
          setError("Không tìm thấy sản phẩm");
        }
      } catch (error) {
        console.error("Error loading product:", error);
        setError("Có lỗi xảy ra khi tải sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product && selectedVariant) {
      addToCart(product, selectedVariant, quantity);
      showToast("Sản phẩm đã được thêm vào giỏ hàng!");
      // Show success message or navigate to cart
    }
  };

  const renderImageItem = ({ item }: { item: { id: string; uri: string } }) => (
    <View style={styles.imageItem}>
      <Image source={{ uri: item.uri }} style={styles.productImage} resizeMode="cover" />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <AppText style={styles.loadingText}>Đang tải...</AppText>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <AppText style={styles.errorText}>{error}</AppText>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
          </Pressable>
        </View>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <AppText style={styles.errorText}>Không tìm thấy sản phẩm</AppText>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
          </Pressable>
        </View>
      </View>
    );
  }

  const images = product.images.map((uri, index) => ({ id: index.toString(), uri }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </Pressable>
        <AppText style={styles.headerTitle} numberOfLines={1}>
          {product.name}
        </AppText>
        <Pressable style={styles.shareButton}>
          <Ionicons name="share-outline" size={24} color={colors.text.primary} />
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Images */}
        <View style={styles.imageSection}>
          <ImageCarousel images={images} height={300} showTitles={false} />
          {product.discountPercentage > 0 && (
            <View style={styles.discountBadge}>
              <AppText style={styles.discountText}>-{product.discountPercentage}%</AppText>
            </View>
          )}
        </View>
        {/* Product Info */}
        <View style={styles.infoSection}>
          <AppText style={styles.productName}>{product.name}</AppText>
          <View style={styles.priceContainer}>
            <AppText style={styles.currentPrice}>{formatCurrency(selectedVariant?.price || product.price)}</AppText>
            {product.discountPercentage > 0 && (
              <AppText style={styles.originalPrice}>{formatCurrency(product.originalPrice)}</AppText>
            )}
          </View>
          <View style={styles.ratingContainer}>
            {/* <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={16} /> */}
          </View>
          <AppText style={styles.description}>{product.shortDescription}</AppText>
        </View>
        {/* Variants */}
        {product.variants.length > 1 && (
          <View style={styles.variantSection}>
            <AppText style={styles.sectionTitle}>Tùy chọn</AppText>
            <VariantSelector
              variants={product.variants}
              selectedId={selectedVariant?.id || product.variants[0].id}
              onSelect={setSelectedVariant}
              type="text"
            />
          </View>
        )}
        {/* Quantity */}
        <View style={styles.quantitySection}>
          <AppText style={styles.sectionTitle}>Số lượng</AppText>
          <QuantitySelector
            value={quantity}
            onChange={setQuantity}
            min={1}
            max={selectedVariant?.stock || product.stock}
          />
        </View>
        {/* Specifications */}
        <View style={styles.specsSection}>
          <AppText style={styles.sectionTitle}>Thông số kỹ thuật</AppText>
          {Object.entries(product.specifications).map(([key, value]) => (
            <View key={key} style={styles.specItem}>
              <AppText style={styles.specLabel}>{key}:</AppText>
              <AppText style={styles.specValue}>{value}</AppText>
            </View>
          ))}
        </View>
        {/* Tags */}
        {product.tags.length > 0 && (
          <View style={styles.tagsSection}>
            <AppText style={styles.sectionTitle}>Tags</AppText>
            <View style={styles.tagsContainer}>
              {product.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <AppText style={styles.tagText}>#{tag}</AppText>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceInfo}>
          <AppText style={styles.priceLabel}>Giá:</AppText>
          <AppText style={styles.bottomPrice}>{formatCurrency(selectedVariant?.price || product.price)}</AppText>
          {product.discountPercentage > 0 && (
            <AppText style={styles.bottomOriginalPrice}>{formatCurrency(product.originalPrice)}</AppText>
          )}
        </View>
        <Pressable style={styles.addToCartButton} onPress={handleAddToCart}>
          <AppText style={styles.addToCartText}>Thêm vào giỏ</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: colors.text.secondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing[4],
  },
  errorText: {
    color: colors.text.secondary,
    marginBottom: spacing[4],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    color: colors.text.primary,
    flex: 1,
    textAlign: "center",
    marginHorizontal: spacing[3],
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  imageSection: {
    position: "relative",
  },
  productImage: {
    width: screenWidth,
    height: 300,
  },
  discountBadge: {
    position: "absolute",
    top: spacing[4],
    right: spacing[4],
    backgroundColor: colors.status.error,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: spacing.borderRadius.md,
  },
  discountText: {
    color: colors.text.inverse,
    fontWeight: "700",
  },
  infoSection: {
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[6],
  },
  productName: {
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  productCategory: {
    color: colors.text.secondary,
    marginBottom: spacing[3],
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    marginBottom: spacing[2],
  },
  currentPrice: {
    color: colors.primary[600],
    fontWeight: "700",
    fontSize: 20,
    fontFamily: "Roboto_700Bold",
  },
  originalPrice: {
    color: colors.text.tertiary,
    textDecorationLine: "line-through",
    fontSize: 16,
    fontFamily: "Roboto_400Regular",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing[3],
  },
  ratingText: {
    color: colors.text.secondary,
    marginLeft: spacing[1],
    marginRight: spacing[1],
    fontSize: 14,
  },
  reviewCount: {
    color: colors.text.tertiary,
    fontSize: 14,
  },
  description: {
    color: colors.text.primary,
    lineHeight: 24,
  },
  variantSection: {
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  sectionTitle: {
    color: colors.text.primary,
    marginBottom: spacing[3],
  },
  variantSelector: {
    marginBottom: spacing[2],
  },
  quantitySection: {
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  quantitySelector: {
    marginBottom: spacing[2],
  },
  stockText: {
    color: colors.text.secondary,
  },
  specsSection: {
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  specItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing[2],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  specLabel: {
    color: colors.text.secondary,
    fontWeight: "500",
  },
  specValue: {
    color: colors.text.primary,
    flex: 1,
    textAlign: "right",
  },
  tagsSection: {
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
  tag: {
    backgroundColor: colors.primary[100],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: spacing.borderRadius.full,
  },
  tagText: {
    color: colors.primary[600],
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    backgroundColor: colors.background.primary,
  },
  priceInfo: {
    flex: 1,
  },
  bottomPrice: {
    color: colors.primary[600],
    fontWeight: "700",
  },
  bottomOriginalPrice: {
    color: colors.text.tertiary,
    textDecorationLine: "line-through",
  },
  addToCartButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
    borderRadius: spacing.borderRadius.md,
    minWidth: 140,
    alignItems: "center",
  },
  addToCartText: {
    color: colors.text.inverse,
  },
  imageItem: {
    width: screenWidth,
    height: 300,
  },
  priceLabel: {
    color: colors.text.secondary,
    marginBottom: spacing[2],
  },
});
