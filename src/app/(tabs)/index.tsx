import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "../../components/AppText";
import { Badge, ImageCarousel, RatingStars } from "../../components/common";
import { useToast } from "../../contexts/ToastContext";
import { useCartStore } from "../../stores/cartStore";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import type { Banner, Category, Product } from "../../utils/fakeApi";
import { getMockBanners, getMockCategories, getMockFeaturedProducts } from "../../utils/fakeApi";
import { formatCurrency } from "../../utils/formatter";

export default function HomeScreen() {
  const router = useRouter();
  const { addToCart, totalQuantity } = useCartStore();
  const { showToast } = useToast();
  const [banners, setBanners] = React.useState<Banner[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  // Get total quantity safely
  const cartQuantity = React.useMemo(() => {
    try {
      return totalQuantity();
    } catch (error) {
      console.error("Error getting total quantity:", error);
      return 0;
    }
  }, [totalQuantity]);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const [bannersData, categoriesData, productsData] = await Promise.all([
          getMockBanners(),
          getMockCategories(),
          getMockFeaturedProducts(),
        ]);

        // Ensure data is not undefined
        setBanners(bannersData || []);
        setCategories(categoriesData || []);
        setFeaturedProducts(productsData || []);
      } catch (error) {
        console.error("Error loading home data:", error);
        // Set empty arrays as fallback
        setBanners([]);
        setCategories([]);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const renderProduct = (product: Product) => {
    if (!product) return null;

    return (
      <Pressable style={styles.productItem} onPress={() => router.push(`/product/${product.id}`)}>
        <View style={styles.productImageContainer}>
          <Image source={{ uri: product.thumbnail }} style={styles.productImage} resizeMode="cover" />
          {product.discountPercentage > 0 && (
            <View style={styles.discountBadge}>
              <AppText style={styles.discountText}>-{product.discountPercentage}%</AppText>
            </View>
          )}
          {product.isNew && (
            <View style={styles.newBadge}>
              <AppText style={styles.newText}>NEW</AppText>
            </View>
          )}
        </View>
        <View style={styles.productInfo}>
          <AppText style={styles.productName} numberOfLines={2}>
            {product.name}
          </AppText>
          <View style={styles.productPriceContainer}>
            <AppText style={styles.productPrice}>{formatCurrency(product.price)}</AppText>
            {product.discountPercentage > 0 && (
              <AppText style={styles.productOriginalPrice}>{formatCurrency(product.originalPrice)}</AppText>
            )}
          </View>
          {product.discountPercentage > 0 && (
            <AppText style={styles.productDiscount}>-{product.discountPercentage}%</AppText>
          )}
          <View style={styles.productRating}>
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
          </View>
          <Pressable style={styles.addToCartButton} onPress={() => handleAddToCart(product)}>
            <AppText style={styles.addToCartText}>Thêm vào giỏ</AppText>
          </Pressable>
        </View>
      </Pressable>
    );
  };

  const handleAddToCart = (product: Product) => {
    try {
      // Use default variant and quantity 1 for quick add
      const defaultVariant = product.variants?.[0] || {
        id: "default",
        name: "Mặc định",
        price: product.price,
      };
      addToCart(product, defaultVariant, 1);
      showToast("Sản phẩm đã được thêm vào giỏ hàng!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      showToast("Có lỗi xảy ra khi thêm vào giỏ hàng", "error");
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <AppText style={styles.loadingText}>Đang tải...</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <AppText style={styles.logo}>Keyboard Store</AppText>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.searchButton}>
              <Ionicons name="search-outline" size={20} color={colors.text.primary} />
            </Pressable>
            <Pressable style={styles.cartButton} onPress={() => router.push("/(tabs)/demo")}>
              <Ionicons name="cart-outline" size={20} color={colors.text.inverse} />
              <Badge value={cartQuantity} />
            </Pressable>
          </View>
        </View>

        {/* Banner Carousel */}
        <View style={styles.bannerSection}>
          <ImageCarousel
            images={
              banners?.map((banner) => ({
                id: banner?.id,
                uri: banner?.image,
                title: banner?.title,
                description: banner?.description,
              })) || []
            }
            height={250}
            showTitles={true}
          />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Danh mục</AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories?.map((category) => (
              <Pressable
                key={category?.id}
                style={styles.categoryFilter}
                onPress={() => router.push(`/(tabs)/explore?category=${category?.slug}`)}
              >
                <AppText style={styles.categoryFilterText}>{category?.name}</AppText>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Sản phẩm nổi bật</AppText>
          <View style={styles.productsGrid}>
            {featuredProducts?.map((product) => (
              <View key={product?.id} style={styles.productWrapper}>
                {renderProduct(product)}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    backgroundColor: colors.background.primary,
  },
  headerLeft: {
    flex: 1,
  },
  logo: {
    color: colors.primary[600],
    fontWeight: "bold",
    fontFamily: "Roboto_500Medium",
    fontSize: 20,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary[500],
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  bannerSection: {
    marginBottom: spacing[6],
  },
  bannerContainer: {
    position: "relative",
    height: 200,
    overflow: "hidden",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  bannerOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing[4],
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  bannerTitle: {
    color: colors.text.inverse,
    marginBottom: spacing[1],
  },
  bannerSubtitle: {
    color: colors.text.inverse,
    marginBottom: spacing[3],
  },
  bannerButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: spacing.borderRadius.md,
    alignSelf: "flex-start",
  },
  bannerButtonText: {
    color: colors.text.inverse,
  },
  section: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    marginBottom: spacing[6],
  },
  sectionTitle: {
    color: colors.text.primary,
    marginBottom: spacing[4],
    fontWeight: "600",
  },
  categoriesContainer: {
    marginHorizontal: -spacing.layout.screen.horizontal,
  },
  categoriesContent: {
    paddingHorizontal: spacing.layout.screen.horizontal,
  },
  categoryFilter: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[1],
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border.light,
    marginRight: spacing[2],
    minWidth: 80,
    alignItems: "center",
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryFilterText: {
    color: colors.text.primary,
    fontWeight: "500",
    fontSize: 14,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing[2],
    paddingBottom: spacing[4],
  },
  productWrapper: {
    width: "50%",
    paddingHorizontal: spacing[2],
    marginBottom: spacing[4],
  },
  productItem: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border.light,
    height: 280, // Fixed height for consistency
  },
  productImageContainer: {
    position: "relative",
    height: 160, // Fixed height for image
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: spacing[2],
    left: spacing[2],
    backgroundColor: colors.status.error,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: spacing.borderRadius.sm,
  },
  discountText: {
    color: colors.text.inverse,
    fontWeight: "600",
    fontSize: 12,
  },
  newBadge: {
    position: "absolute",
    top: spacing[2],
    right: spacing[2],
    backgroundColor: colors.status.success,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: spacing.borderRadius.sm,
  },
  newText: {
    color: colors.text.inverse,
    fontWeight: "600",
    fontSize: 12,
  },
  productInfo: {
    padding: spacing[3],
    flex: 1,
    justifyContent: "space-between",
  },
  productName: {
    color: colors.text.primary,
    marginBottom: spacing[2],
    fontWeight: "500",
    lineHeight: 18,
    fontSize: 14,
    height: 36, // Fixed height for 2 lines
  },
  productPriceContainer: {
    flexDirection: "column",
    marginBottom: spacing[2],
  },
  productPrice: {
    color: colors.primary[600],
    fontFamily: "Roboto_700Bold",
    fontWeight: "700",
    marginRight: spacing[2],
    fontSize: 16,
  },
  productOriginalPrice: {
    color: colors.text.tertiary,
    textDecorationLine: "line-through",
    fontFamily: "Roboto_400Regular",
    fontSize: 14,
  },
  productDiscount: {
    color: colors.status.error,
    fontWeight: "600",
    fontSize: 14,
    marginBottom: spacing[2],
  },
  productRating: {
    flexDirection: "row",
    alignItems: "center",
  },
  addToCartButton: {
    backgroundColor: colors.primary[500],
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: spacing.borderRadius.md,
    alignSelf: "flex-start",
    marginTop: spacing[3],
  },
  addToCartText: {
    color: colors.text.inverse,
    fontWeight: "600",
    fontSize: 14,
  },
});
