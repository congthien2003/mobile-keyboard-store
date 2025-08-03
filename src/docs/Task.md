# Kế hoạch dự án E-commerce Demo (React Native + Expo)

## Link Figma: eCommerce App UI Kit - Case Study Ecommerce Mobile App UI kit (Community) – Figma

## 1. Dự án tôi đã setup sẵn

- [ ] Hãy đọc và nắm vững source code trước.
- [ ] Domain của app sẽ là E-commerce về Keyboard (Bàn phím cơ custom - gồm Kit, Full Phím, Switch, Keycap, Phụ kiện,...).

## 2. Thiết kế Theme & Màu Chủ Đạo

- [ ] Define file `theme/colors.ts` với **mã màu chủ đạo** (primary, secondary, text, background...).
- [ ] Define `typography.ts` cho font-size, font-weight, line-height.
- [ ] Tạo `theme/index.ts` export toàn bộ style (colors, typography, spacing).

## 3. Mock Data

- [ ] Tạo folder `mocks/` chứa:
- `products.json` (list sản phẩm + variant).
- `categories.json`.
- `banners.json` (mock carousel banners).
- [ ] Viết hàm `getMockProducts()` trong `utils/fakeApi.ts` để simulate call API.

## 4. Quản lý State với Zustand + MMKV

- [ ] Tạo `store/cartStore.ts`:
- Actions: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`.
- Persist với MMKV.
- [ ] Tạo `store/productStore.ts` (nếu cần lưu filter, variant được chọn).

## 5. Navigation & Routing

- [ ] File-based routing cho:
- `/` (Home)
- `/products` (Danh sách sản phẩm)
- `/products/[id]` (Chi tiết sản phẩm)
- `/cart` (Giỏ hàng)
- `/checkout` (Thanh toán - mockup)
- [ ] Tạo **tab bottom navigation** (Home, Categories, Cart, Profile).
- [ ] Custom header với màu chủ đạo.

## 6. Build Component Common

> Bạn đã có sẵn một số component. Kiểm tra và bổ sung thêm nếu thiếu:

- [ ] `Badge` (số lượng trong giỏ hàng).
- [ ] `QuantitySelector` (tăng/giảm số lượng).
- [ ] `VariantSelector` (chọn màu/size).
- [ ] `Carousel` (banner hoặc sản phẩm nổi bật).
- [ ] Tạo `components/common/index.ts` export tất cả.

## 7. Màn hình chính

- [ ] **Home Screen**: banner carousel, danh mục nổi bật, sản phẩm hot.
- [ ] **Product List Screen**: grid/list products, có filter cơ bản.
- [ ] **Product Detail Screen**: ảnh sản phẩm, variant selector, nút thêm vào giỏ.
- [ ] **Cart Screen**: danh sách sản phẩm trong giỏ, cập nhật số lượng, tổng tiền.
- [ ] **Checkout Screen**: mock thông tin thanh toán.
- [ ] **Profile/Account Screen**: mock thông tin người dùng.

## 8. Logic Giỏ Hàng

- [ ] Thêm sản phẩm với variant và quantity.
- [ ] Cập nhật số lượng trong giỏ.
- [ ] Tính tổng số sản phẩm, tổng tiền.
- [ ] Persist với MMKV để không mất dữ liệu khi reload app.

## 9. Tối ưu & Tiện Ích

- [ ] Viết hàm `formatCurrency` trong `utils/formatter.ts`.
- [ ] Viết hàm `getProductVariantText` để hiển thị variant.

## 10. Testing & Hoàn Thiện

- [ ] Test tất cả màn hình với mock data.
- [ ] Test logic giỏ hàng (add/remove/update).
- [ ] Kiểm tra UI trên iOS/Android.
- [ ] Chuẩn bị bản demo (Expo build preview).
