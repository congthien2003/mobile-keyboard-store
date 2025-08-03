import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "../../components/AppText";
import { QuantitySelector } from "../../components/common";
import { useToast } from "../../contexts/ToastContext";
import { useCartStore } from "../../stores/cartStore";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { formatCurrency } from "../../utils/formatter";

export default function CartScreen() {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, totalQuantity, totalPrice, clearCart } = useCartStore();
  const { showToast } = useToast();

  const handleUpdateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
    } else {
      updateQuantity(productId, variantId, quantity);
    }
  };

  const handleCheckout = () => {
    // Navigate to checkout screen (placeholder)
    router.push("/(tabs)/explore");
  };

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Giỏ hàng</AppText>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={64} color={colors.text.tertiary} />
          <AppText style={styles.emptyTitle}>Giỏ hàng trống</AppText>
          <AppText style={styles.emptySubtitle}>Hãy thêm sản phẩm vào giỏ hàng để bắt đầu mua sắm</AppText>
          <Pressable style={styles.continueShoppingButton} onPress={() => router.push("/(tabs)/explore")}>
            <AppText style={styles.continueShoppingText}>Tiếp tục mua sắm</AppText>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <AppText style={styles.headerTitle}>Giỏ hàng ({totalQuantity()})</AppText>
        <Pressable style={styles.clearButton} onPress={clearCart}>
          <AppText style={styles.clearButtonText}>Xóa tất cả</AppText>
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        <View style={styles.itemsContainer}>
          {items.map((item) => (
            <View key={`${item.productId}-${item.variantId}`} style={styles.cartItem}>
              <Image source={{ uri: item.product.thumbnail }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <AppText style={styles.itemName} numberOfLines={2}>
                  {item.product.name}
                </AppText>
                <AppText style={styles.itemVariant}>{item.variant.name}</AppText>
                <AppText style={styles.itemPrice}>{formatCurrency(item.variant.price * item.quantity)}</AppText>
                <View style={styles.itemActions}>
                  <QuantitySelector
                    value={item.quantity}
                    onChange={(qty) => handleUpdateQuantity(item.productId, item.variantId, qty)}
                    min={1}
                    max={item.variant.stock}
                  />
                  <Pressable
                    style={styles.removeButton}
                    onPress={() => {
                      removeFromCart(item.productId, item.variantId);
                      showToast("Đã xóa sản phẩm khỏi giỏ hàng", "success");
                    }}
                  >
                    <Ionicons name="trash-outline" size={16} color={colors.status.error} />
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.summaryContainer}>
          <AppText style={styles.summaryTitle}>Tóm tắt đơn hàng</AppText>

          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Tạm tính:</AppText>
            <AppText style={styles.summaryValue}>{formatCurrency(totalPrice())}</AppText>
          </View>

          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Phí vận chuyển:</AppText>
            <AppText style={styles.summaryValue}>{formatCurrency(0)}</AppText>
          </View>

          <View style={styles.summaryRow}>
            <AppText style={styles.summaryLabel}>Thuế (10%):</AppText>
            <AppText style={styles.summaryValue}>{formatCurrency(totalPrice() * 0.1)}</AppText>
          </View>

          <View style={[styles.summaryRow, styles.totalRow]}>
            <AppText style={styles.totalLabel}>Tổng cộng:</AppText>
            <AppText style={styles.totalValue}>{formatCurrency(totalPrice() * 1.1)}</AppText>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.totalInfo}>
          <AppText style={styles.totalText}>Tổng cộng:</AppText>
          <AppText style={styles.totalAmount}>{formatCurrency(totalPrice() * 1.1)}</AppText>
        </View>
        <Pressable style={styles.checkoutButton} onPress={handleCheckout}>
          <AppText style={styles.checkoutButtonText}>Thanh toán</AppText>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  headerTitle: {
    color: colors.text.primary,
    fontSize: 20,
    fontFamily: "Roboto_500Medium",
    fontWeight: "600",
  },
  clearButton: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderRadius: spacing.borderRadius.md,
    backgroundColor: colors.background.secondary,
  },
  clearButtonText: {
    color: colors.status.error,
  },
  content: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.layout.screen.horizontal,
  },
  emptyTitle: {
    color: colors.text.primary,
    marginBottom: spacing[2],
  },
  emptySubtitle: {
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing[6],
  },
  continueShoppingButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
    borderRadius: spacing.borderRadius.md,
  },
  continueShoppingText: {
    color: colors.text.inverse,
  },
  itemsContainer: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing[4],
    marginBottom: spacing[3],
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: spacing.borderRadius.md,
    marginRight: spacing[4],
  },
  itemInfo: {
    flex: 1,
    justifyContent: "space-between",
  },
  itemName: {
    color: colors.text.primary,
    fontWeight: "600",
    marginBottom: spacing[1],
  },
  itemVariant: {
    color: colors.text.secondary,
    marginBottom: spacing[2],
  },
  itemPrice: {
    color: colors.primary[600],
    fontWeight: "700",
    marginBottom: spacing[3],
    fontSize: 18,
    fontFamily: "Roboto_700Bold",
  },
  itemActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  removeButton: {
    padding: spacing[2],
  },
  removeButtonText: {
    fontSize: 18,
  },
  summaryContainer: {
    margin: spacing.layout.screen.horizontal,
    padding: spacing[4],
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    marginBottom: spacing[4],
  },
  summaryTitle: {
    color: colors.text.primary,
    marginBottom: spacing[4],
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing[2],
  },
  summaryLabel: {
    color: colors.text.secondary,
  },
  summaryValue: {
    color: colors.text.primary,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    marginTop: spacing[2],
    paddingTop: spacing[3],
  },
  totalLabel: {
    color: colors.text.primary,
    fontWeight: "700",
  },
  totalValue: {
    color: colors.primary[600],
    fontWeight: "700",
    fontSize: 18,
    fontFamily: "Roboto_700Bold",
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
  totalInfo: {
    flex: 1,
  },
  totalText: {
    color: colors.text.secondary,
  },
  totalAmount: {
    color: colors.primary[600],
    fontWeight: "700",
    fontSize: 18,
    fontFamily: "Roboto_700Bold",
  },
  checkoutButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
    borderRadius: spacing.borderRadius.md,
    minWidth: 140,
    alignItems: "center",
  },
  checkoutButtonText: {
    color: colors.text.inverse,
  },
});
