# Keyboard Store - E-commerce Demo App

Ứng dụng E-commerce demo về bàn phím cơ học được xây dựng bằng React Native và Expo.

## 🚀 Tính năng chính

### 📱 Màn hình chính

- **Home Screen**: Banner carousel, danh mục sản phẩm, sản phẩm nổi bật
- **Product List**: Danh sách sản phẩm với tìm kiếm và lọc theo danh mục
- **Product Detail**: Chi tiết sản phẩm với variant selector và thêm vào giỏ hàng
- **Cart Screen**: Giỏ hàng với cập nhật số lượng và tính tổng tiền
- **Checkout Screen**: Thanh toán với form thông tin giao hàng
- **Profile Screen**: Thông tin tài khoản và menu tùy chọn

### 🛒 Logic giỏ hàng

- Thêm/xóa sản phẩm với variant và số lượng
- Cập nhật số lượng trong giỏ hàng
- Tính tổng số sản phẩm và tổng tiền
- Persist dữ liệu với MMKV

### 🎨 UI/UX

- Theme system hoàn chỉnh (colors, typography, spacing)
- Responsive design cho mobile
- Smooth animations và transitions
- Vietnamese localization

## 🛠 Công nghệ sử dụng

- **React Native** + **Expo**
- **Expo Router** cho navigation
- **Zustand** cho state management
- **MMKV** cho persistent storage
- **TypeScript** cho type safety

## 📁 Cấu trúc dự án

```
src/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home Screen
│   │   ├── explore.tsx    # Product List
│   │   ├── demo.tsx       # Cart Screen
│   │   ├── profile.tsx    # Profile Screen
│   │   └── _layout.tsx    # Tab layout
│   ├── product/           # Product routes
│   │   └── [id].tsx       # Product Detail
│   ├── checkout.tsx       # Checkout Screen
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── common/           # E-commerce components
│   │   ├── Badge.tsx
│   │   ├── QuantitySelector.tsx
│   │   ├── VariantSelector.tsx
│   │   └── index.ts
│   └── ...               # Other components
├── theme/                # Design system
│   ├── colors.ts         # Color palette
│   ├── typography.ts     # Typography system
│   ├── spacing.ts        # Spacing system
│   └── index.ts          # Theme exports
├── stores/               # State management
│   └── cartStore.ts      # Cart state with MMKV
├── utils/                # Utilities
│   ├── fakeApi.ts        # Mock API functions
│   └── formatter.ts      # Formatting utilities
├── mocks/                # Mock data
│   ├── products.json     # Product data
│   ├── categories.json   # Category data
│   └── banners.json      # Banner data
└── constants/            # App constants
```

## 🎯 Domain & Mock Data

### Domain: Keyboard E-commerce

- **Mechanical Keyboards**: Bàn phím cơ học cao cấp
- **Keyboard Kits**: Kit tự lắp ráp
- **Switches**: Switch cơ học
- **Keycaps**: Keycap custom
- **Accessories**: Phụ kiện bàn phím
- **Gaming Keyboards**: Bàn phím gaming

### Mock Data

- 20+ sản phẩm với variants và specifications
- 6 danh mục chính
- 4 banner carousel
- API simulation với delay và filtering

## 🚀 Cài đặt và chạy

### Yêu cầu

- Node.js 18+
- Expo CLI
- iOS Simulator hoặc Android Emulator

### Cài đặt

```bash
# Clone repository
git clone <repository-url>
cd keyboard-ecommerce

# Cài đặt dependencies
npm install

# Chạy development server
npx expo start
```

### Chạy trên thiết bị

```bash
# iOS
npx expo run:ios

# Android
npx expo run:android

# Web
npx expo start --web
```

## 📱 Tính năng chi tiết

### Home Screen

- Banner carousel với overlay text
- Categories horizontal scroll
- Featured products grid
- Cart badge với số lượng thực

### Product List

- Search functionality
- Category filtering
- Grid/List view toggle
- Product cards với rating và price

### Product Detail

- Image carousel
- Variant selector (text/color)
- Quantity selector
- Specifications và tags
- Add to cart integration

### Cart & Checkout

- Cart items management
- Quantity updates
- Price calculations
- Checkout form
- Payment methods

### Profile

- User information
- Order statistics
- Menu navigation
- Logout functionality

## 🎨 Design System

### Colors

- **Primary**: RGB mechanical keyboard theme
- **Secondary**: Gaming accent colors
- **Neutral**: Grayscale palette
- **Status**: Success, error, warning colors

### Typography

- **Font Family**: Roboto
- **Font Sizes**: 12px - 48px scale
- **Font Weights**: 400, 500, 600, 700
- **Line Heights**: Optimized for readability

### Spacing

- **Base Unit**: 4px grid system
- **Component Spacing**: Consistent padding/margins
- **Layout Spacing**: Screen-level spacing

## 🔧 State Management

### Cart Store (Zustand + MMKV)

```typescript
interface CartState {
  items: CartItem[];
  addToCart: (product, variant, quantity) => void;
  removeFromCart: (productId, variantId) => void;
  updateQuantity: (productId, variantId, quantity) => void;
  clearCart: () => void;
  totalQuantity: () => number;
  totalPrice: () => number;
}
```

### Persistence

- MMKV storage cho cart data
- Automatic persistence khi app restart
- JSON serialization/deserialization

## 📊 Performance Optimizations

- **Lazy Loading**: Components và screens
- **Memoization**: React.useMemo cho expensive calculations
- **Image Optimization**: Placeholder images
- **Bundle Splitting**: Code splitting với Expo Router

## 🧪 Testing

### Manual Testing Checklist

- [ ] Navigation giữa các màn hình
- [ ] Add/remove items từ cart
- [ ] Update quantities
- [ ] Search và filter products
- [ ] Checkout flow
- [ ] Responsive design
- [ ] Error handling

### Test Data

- Mock products với đầy đủ variants
- Test cart scenarios
- Edge cases cho quantity limits

## 🚀 Deployment

### Expo Build

```bash
# Build cho production
eas build --platform ios
eas build --platform android

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

### Environment Variables

```bash
# .env
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_APP_VERSION=1.0.0
```

## 📝 TODO & Roadmap

### Phase 2

- [ ] Real API integration
- [ ] User authentication
- [ ] Push notifications
- [ ] Payment gateway
- [ ] Order tracking

### Phase 3

- [ ] Wishlist functionality
- [ ] Product reviews
- [ ] Social sharing
- [ ] Analytics integration
- [ ] Performance monitoring

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

**Keyboard Store Team**

- Email: contact@keyboardstore.com
- Website: https://keyboardstore.com

---

**Note**: Đây là ứng dụng demo với mock data. Để sử dụng production, cần tích hợp với backend API thực tế.
