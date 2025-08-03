import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { AppText } from "../../components/AppText";
import { RatingStars } from "../../components/common";
import { useToast } from "../../contexts/ToastContext";
import { useCartStore } from "../../stores/cartStore";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import type { Category, Product } from "../../utils/fakeApi";
import { getMockCategories, getMockProducts } from "../../utils/fakeApi";
import { formatCurrency } from "../../utils/formatter";

export default function ProductListScreen() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [isSearchFocused, setIsSearchFocused] = React.useState(false);

  const router = useRouter();
  const { addToCart } = useCartStore();
  const { showToast } = useToast();

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([getMockProducts(), getMockCategories()]);

        // Ensure data is not undefined
        setProducts(productsData?.data || []);
        setCategories(categoriesData || []);
        console.log("Loaded categories:", categoriesData);
        console.log("Loaded products:", productsData?.data?.length || 0);
      } catch (error) {
        console.error("Error loading products:", error);
        // Set empty arrays as fallback
        setProducts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredProducts = React.useMemo(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter((product) => product.categoryId === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    return filtered;
  }, [products, selectedCategory, searchQuery]);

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

  const handleViewMode = (mode: "grid" | "list") => {
    setViewMode(mode);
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
      {/* Header */}
      <View style={styles.header}>
        <AppText style={styles.headerTitle}>Sản phẩm</AppText>
        <View style={styles.headerActions}>
          <Pressable
            style={[styles.viewModeButton, viewMode === "grid" && styles.viewModeButtonActive]}
            onPress={() => handleViewMode("grid")}
          >
            <Ionicons
              name="grid-outline"
              size={24}
              style={[styles.viewModeIcon, viewMode === "grid" && styles.viewModeIconActive]}
            />
          </Pressable>
          <Pressable
            style={[styles.viewModeButton, viewMode === "list" && styles.viewModeButtonActive]}
            onPress={() => handleViewMode("list")}
          >
            <Ionicons
              name="list-outline"
              size={24}
              style={[styles.viewModeIcon, viewMode === "list" && styles.viewModeIconActive]}
            />
          </Pressable>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchInputContainer, isSearchFocused && styles.searchInputContainerFocused]}>
          <Ionicons
            name="search-outline"
            size={20}
            color={isSearchFocused ? colors.primary[500] : colors.text.tertiary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            // placeholderTextColor={colors.text.tertiary}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </View>
      </View>

      {/* Categories Filter */}
      {categories.length > 0 && (
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categoriesContent}
          >
            <Pressable
              style={[styles.categoryFilter, !selectedCategory && styles.categoryFilterActive]}
              onPress={() => setSelectedCategory("")}
            >
              <AppText style={[styles.categoryFilterText, !selectedCategory && styles.categoryFilterTextActive]}>
                Tất cả
              </AppText>
            </Pressable>
            {categories?.map((category) => (
              <Pressable
                key={category?.id}
                style={[styles.categoryFilter, selectedCategory === category?.id && styles.categoryFilterActive]}
                onPress={() => setSelectedCategory(category?.id || "")}
              >
                <AppText
                  style={[
                    styles.categoryFilterText,
                    selectedCategory === category?.id && styles.categoryFilterTextActive,
                  ]}
                >
                  {category?.name}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Products */}
      <ScrollView style={styles.productsContainer} showsVerticalScrollIndicator={false}>
        <View style={[styles.productsGrid, viewMode === "list" && styles.productsList]}>
          {filteredProducts?.map(renderProduct)}
        </View>
        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <AppText style={styles.emptyText}>Không tìm thấy sản phẩm</AppText>
            <AppText style={styles.emptySubtext}>Thử tìm kiếm với từ khóa khác</AppText>
          </View>
        )}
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
    backgroundColor: colors.background.primary,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    color: colors.text.primary,
    fontWeight: "700",
    fontSize: 24,
  },
  headerActions: {
    flexDirection: "row",
    gap: spacing[2],
  },
  viewModeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.accent,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border.light,
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  viewModeButtonActive: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
    shadowColor: colors.primary[500],
    shadowOpacity: 0.3,
  },
  viewModeIcon: {
    color: colors.text.secondary,
  },
  viewModeIconActive: {
    color: colors.text.inverse,
  },
  searchContainer: {
    marginTop: spacing[4],
    paddingHorizontal: spacing.layout.screen.horizontal,
    marginBottom: spacing[4],
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.xl,
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border.light,
    height: 48,
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInputContainerFocused: {
    borderColor: colors.primary[500],
    borderWidth: 2,
    shadowColor: colors.primary[500],
    shadowOpacity: 0.3,
  },
  searchIcon: {
    marginRight: spacing[3],
  },
  searchInput: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 16,
  },
  categoriesSection: {
    marginBottom: spacing[3],
  },
  categoriesContainer: {
    paddingVertical: spacing[3],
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
  categoryFilterActive: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
    shadowColor: colors.primary[500],
    shadowOpacity: 0.3,
  },
  categoryFilterText: {
    color: colors.text.secondary,
    fontWeight: "500",
    fontSize: 14,
    textAlign: "center",
  },
  categoryFilterTextActive: {
    color: colors.text.inverse,
    fontWeight: "600",
  },
  productsContainer: {
    flex: 1,
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: spacing.layout.screen.horizontal,
    gap: spacing[3],
    paddingBottom: spacing[4],
  },
  productsList: {
    flexDirection: "column",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingBottom: spacing[4],
  },
  productItem: {
    width: "47%",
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[8],
  },
  emptyText: {
    color: colors.text.primary,
    fontWeight: "700",
    marginBottom: spacing[2],
    fontSize: 20,
  },
  emptySubtext: {
    color: colors.text.secondary,
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
  },
});
