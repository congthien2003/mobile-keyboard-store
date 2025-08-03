import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { AppText } from "../components/AppText";
import { useToast } from "../contexts/ToastContext";
import { useCartStore } from "../stores/cartStore";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { formatCurrency } from "../utils/formatter";

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const { showToast } = useToast();

  const [shippingInfo, setShippingInfo] = React.useState({
    fullName: "Nguyễn Văn A",
    phone: "0123456789",
    address: "123 Đường ABC, Quận 1, TP.HCM",
    city: "TP.HCM",
    zipCode: "70000",
  });

  const [paymentMethod, setPaymentMethod] = React.useState<"cod" | "bank" | "momo">("cod");
  const [loading, setLoading] = React.useState(false);

  const subtotal = totalPrice();
  const shipping: number = 0; // Free shipping
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);

    // Clear cart and show success
    clearCart();
    showToast("Đặt hàng thành công!", "success");
    router.push("/(tabs)");
  };

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
          </Pressable>
          <AppText style={styles.headerTitle}>Thanh toán</AppText>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.emptyContainer}>
          <AppText style={styles.emptyText}>Giỏ hàng trống</AppText>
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
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </Pressable>
        <AppText style={styles.headerTitle}>Thanh toán</AppText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Shipping Information */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Thông tin giao hàng</AppText>
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <AppText style={styles.inputLabel}>Họ và tên</AppText>
              <TextInput
                style={styles.input}
                value={shippingInfo.fullName}
                onChangeText={(text) => setShippingInfo((prev) => ({ ...prev, fullName: text }))}
                placeholder="Nhập họ và tên"
                placeholderTextColor={colors.text.tertiary}
              />
            </View>

            <View style={styles.inputGroup}>
              <AppText style={styles.inputLabel}>Số điện thoại</AppText>
              <TextInput
                style={styles.input}
                value={shippingInfo.phone}
                onChangeText={(text) => setShippingInfo((prev) => ({ ...prev, phone: text }))}
                placeholder="Nhập số điện thoại"
                placeholderTextColor={colors.text.tertiary}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <AppText style={styles.inputLabel}>Địa chỉ</AppText>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={shippingInfo.address}
                onChangeText={(text) => setShippingInfo((prev) => ({ ...prev, address: text }))}
                placeholder="Nhập địa chỉ giao hàng"
                placeholderTextColor={colors.text.tertiary}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: spacing[2] }]}>
                <AppText style={styles.inputLabel}>Thành phố</AppText>
                <TextInput
                  style={styles.input}
                  value={shippingInfo.city}
                  onChangeText={(text) => setShippingInfo((prev) => ({ ...prev, city: text }))}
                  placeholder="TP.HCM"
                  placeholderTextColor={colors.text.tertiary}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1, marginLeft: spacing[2] }]}>
                <AppText style={styles.inputLabel}>Mã bưu điện</AppText>
                <TextInput
                  style={styles.input}
                  value={shippingInfo.zipCode}
                  onChangeText={(text) => setShippingInfo((prev) => ({ ...prev, zipCode: text }))}
                  placeholder="70000"
                  placeholderTextColor={colors.text.tertiary}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Phương thức thanh toán</AppText>
          <View style={styles.paymentMethods}>
            <Pressable
              style={[styles.paymentMethod, paymentMethod === "cod" && styles.paymentMethodActive]}
              onPress={() => setPaymentMethod("cod")}
            >
              <FontAwesome5 name="hand-holding-usd" size={24} color={colors.primary[500]} />
              <View style={styles.paymentInfo}>
                <AppText style={styles.paymentTitle}>Thanh toán khi nhận hàng</AppText>
                <AppText style={styles.paymentDescription}>COD - Cash on Delivery</AppText>
              </View>
              <View style={[styles.radioButton, paymentMethod === "cod" && styles.radioButtonActive]} />
            </Pressable>

            <Pressable
              style={[styles.paymentMethod, paymentMethod === "bank" && styles.paymentMethodActive]}
              onPress={() => setPaymentMethod("bank")}
            >
              <FontAwesome5 name="university" size={24} color={colors.primary[500]} />
              <View style={styles.paymentInfo}>
                <AppText style={styles.paymentTitle}>Chuyển khoản ngân hàng</AppText>
                <AppText style={styles.paymentDescription}>Vietcombank, BIDV, Techcombank</AppText>
              </View>
              <View style={[styles.radioButton, paymentMethod === "bank" && styles.radioButtonActive]} />
            </Pressable>

            <Pressable
              style={[styles.paymentMethod, paymentMethod === "momo" && styles.paymentMethodActive]}
              onPress={() => setPaymentMethod("momo")}
            >
              <FontAwesome5 name="heart" size={24} color={colors.primary[500]} />
              <View style={styles.paymentInfo}>
                <AppText style={styles.paymentTitle}>Ví MoMo</AppText>
                <AppText style={styles.paymentDescription}>Thanh toán qua ví điện tử</AppText>
              </View>
              <View style={[styles.radioButton, paymentMethod === "momo" && styles.radioButtonActive]} />
            </Pressable>
          </View>
        </View>

        {/* Order Items */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Sản phẩm đã chọn</AppText>
          <View style={styles.orderItems}>
            {items.map((item) => (
              <View key={`${item.productId}-${item.variantId}`} style={styles.orderItem}>
                <View style={styles.orderItemInfo}>
                  <AppText style={styles.orderItemName} numberOfLines={2}>
                    {item.product.name}
                  </AppText>
                  <AppText style={styles.orderItemVariant}>{item.variant.name}</AppText>
                  <AppText style={styles.orderItemQuantity}>Số lượng: {item.quantity}</AppText>
                </View>
                <AppText style={styles.orderItemPrice}>{formatCurrency(item.variant.price * item.quantity)}</AppText>
              </View>
            ))}
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle}>Tóm tắt đơn hàng</AppText>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <AppText style={styles.summaryLabel}>Tạm tính:</AppText>
              <AppText style={styles.summaryValue}>{formatCurrency(subtotal)}</AppText>
            </View>

            <View style={styles.summaryRow}>
              <AppText style={styles.summaryLabel}>Phí vận chuyển:</AppText>
              <AppText style={styles.summaryValue}>{shipping === 0 ? "Miễn phí" : formatCurrency(shipping)}</AppText>
            </View>

            <View style={styles.summaryRow}>
              <AppText style={styles.summaryLabel}>Thuế (10%):</AppText>
              <AppText style={styles.summaryValue}>{formatCurrency(tax)}</AppText>
            </View>

            <View style={[styles.summaryRow, styles.totalRow]}>
              <AppText style={styles.totalLabel}>Tổng cộng:</AppText>
              <AppText style={styles.totalValue}>{formatCurrency(total)}</AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.totalInfo}>
          <AppText style={styles.totalText}>Tổng cộng:</AppText>
          <AppText style={styles.totalAmount}>{formatCurrency(total)}</AppText>
        </View>
        <Pressable
          style={[styles.placeOrderButton, loading && styles.placeOrderButtonDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          <AppText style={styles.placeOrderButtonText}>{loading ? "Đang xử lý..." : "Đặt hàng"}</AppText>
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
    alignItems: "center",
    justifyContent: "space-between",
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
    fontSize: 20,
    fontFamily: "Roboto_500Medium",
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing[6],
  },
  emptyText: {
    color: colors.text.secondary,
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
  section: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[6],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  sectionTitle: {
    color: colors.text.primary,
    marginBottom: spacing[4],
  },
  formContainer: {
    gap: spacing[4],
  },
  inputGroup: {
    gap: spacing[2],
  },
  inputLabel: {
    color: colors.text.primary,
  },
  input: {
    height: 48,
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.md,
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border.light,
    color: colors.text.primary,
  },
  textArea: {
    height: 80,
    paddingTop: spacing[3],
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
  },
  paymentMethods: {
    gap: spacing[3],
  },
  paymentMethod: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing[4],
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
    marginBottom: spacing[3],
  },
  paymentMethodActive: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    color: colors.text.primary,
    fontWeight: "600",
    marginBottom: spacing[1],
  },
  paymentDescription: {
    color: colors.text.secondary,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.medium,
  },
  radioButtonActive: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[500],
  },
  orderItems: {
    gap: spacing[3],
  },
  orderItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: spacing[3],
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.md,
  },
  orderItemInfo: {
    flex: 1,
    marginRight: spacing[3],
  },
  orderItemName: {
    color: colors.text.primary,
    fontWeight: "600",
    marginBottom: spacing[1],
  },
  orderItemVariant: {
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  orderItemQuantity: {
    color: colors.text.secondary,
  },
  orderItemPrice: {
    color: colors.primary[600],
    fontWeight: "700",
  },
  summaryContainer: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing[4],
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
  },
  placeOrderButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
    borderRadius: spacing.borderRadius.md,
    minWidth: 140,
    alignItems: "center",
  },
  placeOrderButtonDisabled: {
    backgroundColor: colors.text.tertiary,
  },
  placeOrderButtonText: {
    color: colors.text.inverse,
  },
});
