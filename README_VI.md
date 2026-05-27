# Thiên Nga Store - E-commerce Platform

Một website thương mại điện tử cao cấp cho thương hiệu thời trang **Thiên Nga Store** - chuyên về quần áo công sở cho phụ nữ phân khúc premium.

## 🎨 Công nghệ sử dụng

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui + Custom components
- **State Management:** Zustand (cart, wishlist, auth)
- **Authentication:** NextAuth.js (mock for now)
- **Icons:** Lucide React
- **Font:** Google Fonts (Cormorant Garamond, Inter, Italiana)

## 📁 Cấu trúc Project

```
src/
├── app/
│   ├── (main pages - homepage, category, PDP, cart, checkout, account)
│   ├── san-pham/[slug]/          # Product Detail Page
│   ├── danh-muc/[slug]/          # Category listing
│   ├── gio-hang/                 # Shopping cart
│   ├── thanh-toan/               # Checkout
│   ├── tai-khoan/                # Account dashboard
│   ├── yeu-thich/                # Wishlist
│   ├── tim-kiem/                 # Search
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles + design tokens
├── components/
│   ├── ui/                       # Basic UI components (Button, Input, Badge, etc.)
│   ├── common/                   # Feature components (ProductCard, etc.)
│   └── layout/                   # Layout components (Header, Footer)
├── store/                        # Zustand stores (cart, wishlist, auth)
├── data/                         # Mock data (products, categories, vouchers)
├── types/                        # TypeScript interfaces
├── lib/                          # Utilities (formatVND, slugify, etc.)
└── config/                       # Config files
```

## 🚀 Bắt đầu

### Installation

```bash
cd thien-nga-store
npm install
```

### Development

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

### Production Build

```bash
npm run build
npm start
```

## 🎯 Các trang chính

| Trang | Route | Trạng thái |
|-------|-------|-----------|
| Homepage | `/` | ✅ Hoàn thành |
| Category Listing | `/danh-muc/[slug]` | ✅ Hoàn thành |
| Product Detail | `/san-pham/[slug]` | ✅ Hoàn thành |
| Cart | `/gio-hang` | ✅ Hoàn thành |
| Checkout | `/thanh-toan` | ✅ Hoàn thành |
| Account | `/tai-khoan` | ✅ Hoàn thành |
| Wishlist | `/yeu-thich` | ✅ Hoàn thành |
| Search | `/tim-kiem` | 🟡 Placeholder |

## 🎨 Design Tokens

### Màu sắc

- **Primary:** #8B6B43 (Caramel)
- **Accent:** #C9A87E (Champagne Gold)
- **Danger:** #9C2B2B (Red)
- **Success:** #4F6B3A (Green)

### Typography

- **Display:** Cormorant Garamond (Italic)
- **Body:** Inter
- **Brand:** Italiana

### Spacing Scale

4px grid: 0, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 120

### Border Radius

- Buttons/Inputs: 2px
- Cards: 0px
- Rounded: 9999px
- Circle: 50%

## 💾 State Management

### Zustand Stores

- **Cart Store:** `useCartStore()` - Quản lý giỏ hàng
- **Wishlist Store:** `useWishlistStore()` - Danh sách yêu thích
- **Auth Store:** `useAuthStore()` - Thông tin người dùng (mock)

Tất cả data được lưu trong `localStorage`.

## 📊 Mock Data

Project sử dụng mock data từ `/src/data/mock.ts`:

- **Products:** 8 sản phẩm mẫu
- **Categories:** 4 danh mục
- **Vouchers:** 3 mã giảm giá
- **Reviews:** 3 bình luận mẫu

## 🔐 Authentication

Hiện tại sử dụng **mock authentication** thông qua Zustand. Để triển khai thực:

1. Cài đặt `@auth/nextjs`
2. Cấu hình NextAuth với provider (Google, GitHub, etc.)
3. Thay thế mock store bằng session thực

## 📝 Các tính năng

- ✅ Hero slider với countdown
- ✅ Flash sale strip
- ✅ Product grid + quick add-to-cart
- ✅ Product detail page
- ✅ Shopping cart
- ✅ Wishlist
- ✅ Category filtering
- ✅ Responsive design (mobile-first)
- ✅ Design tokens system
- ✅ Multiple color palettes (Champagne, Noir, Rose, Sage)

## 🚧 TODO - Tính năng cần thêm

- [ ] Real product images (thay Unsplash placeholders)
- [ ] Search functionality
- [ ] Payment gateway integration (Stripe, Momo, ZaloPay)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] CMS integration
- [ ] Multi-language support
- [ ] Analytics
- [ ] PWA support

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [shadcn/ui](https://ui.shadcn.com/)

## 📞 Support

Để tìm hiểu thêm về design, xem file:
- `IMPLEMENTATION_GUIDE.md` - Design tokens & rules
- `SCREENS.md` - Chi tiết từng màn hình
- `source/Thien Nga Store.html` - Design reference

---

**Phiên bản:** 1.0.0  
**Ngôn ngữ:** Tiếng Việt  
**Mã nguồn:** Next.js + TypeScript  
**Cập nhật lần cuối:** 2024-05-27
