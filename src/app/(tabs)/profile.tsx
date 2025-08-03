import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "../../components/AppText";
import { useCartStore } from "../../stores/cartStore";
import { colors } from "../../theme/colors";
import { spacing } from "../../theme/spacing";
import { formatCurrency } from "../../utils/formatter";

export default function ProfileScreen() {
  const router = useRouter();
  const { clearCart } = useCartStore();

  const [userInfo] = React.useState({
    name: "Nguyễn Văn A",
    email: "nguyenvana@email.com",
    phone: "0123456789",
    avatar: "https://via.placeholder.com/100x100/0ea5e9/ffffff?text=NV",
    memberSince: "2023",
    totalOrders: 12,
    totalSpent: 8500000,
  });

  const menuItems = [
    {
      id: "orders",
      title: "Đơn hàng của tôi",
      subtitle: "Xem lịch sử đơn hàng",
      icon: "receipt-outline",
    },
    {
      id: "addresses",
      title: "Địa chỉ giao hàng",
      subtitle: "Quản lý địa chỉ",
      icon: "location-outline",
    },
    {
      id: "favorites",
      title: "Sản phẩm yêu thích",
      subtitle: "Danh sách yêu thích",
      icon: "heart-outline",
    },
    {
      id: "notifications",
      title: "Thông báo",
      subtitle: "Cài đặt thông báo",
      icon: "notifications-outline",
    },
    {
      id: "help",
      title: "Trợ giúp & Hỗ trợ",
      subtitle: "Liên hệ hỗ trợ",
      icon: "help-circle-outline",
    },
    {
      id: "about",
      title: "Về chúng tôi",
      subtitle: "Thông tin ứng dụng",
      icon: "information-circle-outline",
    },
  ];

  const handleLogout = () => {
    clearCart();
    router.push("/auth/login");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <AppText style={styles.headerTitle}>Tài khoản</AppText>
        <Pressable style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={colors.text.inverse} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileInfo}>
            <Image source={{ uri: userInfo.avatar }} style={styles.avatar} />
            <View style={styles.userDetails}>
              <AppText style={styles.userName}>{userInfo.name}</AppText>
              <AppText style={styles.userEmail}>{userInfo.email}</AppText>
              <AppText style={styles.userPhone}>{userInfo.phone}</AppText>
            </View>
            <Pressable style={styles.editButton}>
              <AppText style={styles.editButtonText}>Chỉnh sửa</AppText>
            </Pressable>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <AppText style={styles.statNumber}>{userInfo.totalOrders}</AppText>
              <AppText style={styles.statLabel}>Đơn hàng</AppText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <AppText style={styles.statNumber}>{formatCurrency(userInfo.totalSpent)}</AppText>
              <AppText style={styles.statLabel}>Đã chi tiêu</AppText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <AppText style={styles.statNumber}>{userInfo.memberSince}</AppText>
              <AppText style={styles.statLabel}>Thành viên từ</AppText>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <Pressable key={item.id} style={styles.menuItem}>
              <View style={styles.menuItemContent}>
                <View style={styles.menuIconContainer}>
                  <Ionicons name={item.icon as any} size={24} color={colors.primary[500]} />
                </View>
                <View style={styles.menuTextContainer}>
                  <AppText style={styles.menuTitle}>{item.title}</AppText>
                  <AppText style={styles.menuSubtitle}>{item.subtitle}</AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.text.tertiary} />
              </View>
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="exit-outline" size={24} color={colors.text.inverse} />
            <AppText style={styles.logoutText}>Đăng xuất</AppText>
          </Pressable>
        </View>

        {/* App Info */}
        <View style={styles.appInfoSection}>
          <AppText style={styles.appVersion}>Keyboard Store v1.0.0</AppText>
          <AppText style={styles.appCopyright}>© 2024 Keyboard Store. All rights reserved.</AppText>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
    backgroundColor: colors.background.secondary,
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
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.accent,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border.accent,
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: colors.background.secondary,
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[6],
    marginBottom: spacing[4],
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing[6],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: spacing[4],
    borderWidth: 3,
    borderColor: colors.primary[500],
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: colors.text.primary,
    fontWeight: "700",
    fontSize: 20,
    marginBottom: spacing[1],
  },
  userEmail: {
    color: colors.text.secondary,
    fontSize: 14,
    marginBottom: spacing[1],
  },
  userPhone: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  editButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: spacing.borderRadius.lg,
    shadowColor: colors.primary[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  editButtonText: {
    color: colors.text.inverse,
    fontWeight: "600",
    fontSize: 14,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.xl,
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[4],
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    color: colors.primary[600],
    fontWeight: "700",
    fontSize: 18,
    marginBottom: spacing[1],
  },
  statLabel: {
    color: colors.text.secondary,
    fontSize: 12,
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
  },
  menuSection: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    marginBottom: spacing[6],
  },
  menuItem: {
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.lg,
    marginBottom: spacing[2],
    borderWidth: 1,
    borderColor: colors.border.light,
    shadowColor: colors.shadow.light,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[4],
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.accent,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing[3],
    borderWidth: 1,
    borderColor: colors.border.accent,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    color: colors.text.primary,
    fontWeight: "600",
    fontSize: 16,
    marginBottom: spacing[1],
  },
  menuSubtitle: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  logoutSection: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    marginBottom: spacing[6],
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.status.error,
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[6],
    borderRadius: spacing.borderRadius.xl,
    gap: spacing[2],
    shadowColor: colors.status.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutText: {
    color: colors.text.inverse,
    fontWeight: "700",
    fontSize: 16,
  },
  appInfoSection: {
    paddingHorizontal: spacing.layout.screen.horizontal,
    paddingVertical: spacing[6],
    alignItems: "center",
  },
  appVersion: {
    color: colors.text.secondary,
    fontSize: 14,
    marginBottom: spacing[1],
  },
  appCopyright: {
    color: colors.text.tertiary,
    fontSize: 12,
    textAlign: "center",
  },
});
