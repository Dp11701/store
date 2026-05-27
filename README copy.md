# Handoff: Thiên Nga Store — E-commerce thời trang công sở nữ

## Tổng quan

Mockup hi-fi cho website e-commerce **Thiên Nga Store** — thương hiệu thời trang công sở phân khúc premium, dành cho khách hàng nữ <40 tuổi. Bao gồm **8 màn hình desktop** và **5 màn hình mobile** bao phủ toàn bộ flow mua hàng cốt lõi.

## Về các tệp trong gói này

Các tệp trong `source/` là **tài liệu thiết kế tham khảo** — prototype HTML thể hiện look & feel, layout, copy và hành vi mong muốn. **Đây không phải production code để copy nguyên xi.**

Nhiệm vụ của developer là **tái tạo lại các thiết kế HTML này trong môi trường codebase đích** (Next.js, Nuxt, Remix, native mobile, v.v.) sử dụng các pattern và thư viện đã có sẵn của codebase. Nếu chưa có codebase nào, hãy chọn framework phù hợp nhất rồi triển khai từ design tokens trong `IMPLEMENTATION_GUIDE.md`.

## Mức độ hoàn thiện

**Hi-fi (high-fidelity)** — pixel-perfect với màu sắc cuối cùng, typography, spacing, micro-interactions. Developer nên tái tạo UI pixel-perfect dùng component library của codebase đích, hoặc xây dựng từ design tokens nếu chưa có.

## Brand

- **Tên:** Thiên Nga Store · Thiên Nga Maison
- **Định vị:** Thời trang công sở phân khúc premium · phụ nữ <40 tuổi
- **Tone of voice:** Sang trọng, tinh tế, ấm áp, gần gũi. Pha trộn Vogue / Net-a-Porter với tinh thần Việt Nam.
- **Ngôn ngữ:** Tiếng Việt (có thể mở rộng EN sau)

## Hệ thống thiết kế

Design system kế thừa từ **iKame Core DS 1.1** (warm neutral tokens) với một layer brand riêng cho Thiên Nga:

- Token gốc: xem `source/tokens.css` (88 biến `--ik-*` cho color, type, radius, shadow, space)
- Token brand: xem `source/brand.css` (biến `--tn-*` cho palette + density)
- Đầy đủ token-list, palette switching, screen-by-screen spec: xem `IMPLEMENTATION_GUIDE.md`

## Cấu trúc handoff

```
design_handoff_thien_nga/
├── README.md                    ← bạn đang đọc
├── IMPLEMENTATION_GUIDE.md      ← spec chi tiết + design tokens
├── SCREENS.md                   ← liệt kê từng màn hình: mục đích, layout, components
└── source/
    ├── Thien Nga Store.html     ← main canvas hosting tất cả màn hình
    ├── tokens.css               ← iKame core tokens
    ├── brand.css                ← Thiên Nga brand layer
    ├── shared.jsx               ← Header, Footer, ProductCard, Icon, Logo
    ├── screens/
    │   ├── Homepage.jsx
    │   ├── Category.jsx
    │   ├── PDP.jsx
    │   ├── Cart.jsx
    │   ├── Checkout.jsx
    │   ├── Account.jsx
    │   ├── Wishlist.jsx
    │   ├── Search.jsx
    │   └── MobileScreens.jsx    ← Home/PDP/Category/Cart/Checkout mobile
    ├── design-canvas.jsx        ← starter wrapper (không cần port)
    └── tweaks-panel.jsx         ← starter (không cần port — chỉ là dev tool)
```

## Cách xem các thiết kế

Mở `source/Thien Nga Store.html` trong trình duyệt — bạn sẽ thấy tất cả màn hình trên một canvas pan/zoom có thể kéo thả, mở fullscreen, đổi palette/mật độ qua panel Tweaks.

Có thể bỏ qua `design-canvas.jsx` và `tweaks-panel.jsx` khi triển khai — chúng chỉ là công cụ trình bày trong giai đoạn thiết kế.

## Tính năng cần triển khai

- [x] Flash sale countdown (countdown thực-thời gian-thực)
- [x] Đánh giá & xếp hạng sản phẩm (5 sao, bộ lọc)
- [x] Mã giảm giá / voucher (lưu + áp dụng)
- [x] Quick add-to-cart (hover trên product card)
- [ ] Multi-currency / multi-language (chuẩn bị, mặc định VI)
- [ ] Membership tier (Bạch Kim, Kim Cương — đã có UI ở `Account.jsx`)

## Assets

- **Hình sản phẩm/lookbook:** dùng Unsplash placeholder (xem URL trong `shared.jsx` PRODUCTS array và từng screen). **Cần thay bằng hình thật trước khi launch.**
- **Logo:** wordmark text-based dùng font Italiana (xem component `Logo` trong `shared.jsx`). Nên có version SVG riêng cho final.
- **Icon:** custom SVG inline trong `shared.jsx` (~20 icon, stroke 1.5px style Phosphor). Có thể thay bằng `@phosphor-icons/react` thực sự khi implement.

## Font

- **Cormorant Garamond** (display, italic): Google Fonts — có hỗ trợ tiếng Việt đầy đủ
- **Inter** (body): Google Fonts — có hỗ trợ tiếng Việt đầy đủ
- **Italiana** (brand wordmark): Google Fonts

Tất cả import qua `@import url(...)` ở đầu `tokens.css` và `brand.css`. Trong codebase đích nên dùng `next/font` (Next.js) hoặc tương đương để tự host.

## Đề xuất framework triển khai

Nếu chưa có codebase, đề xuất:

- **Web:** Next.js 14+ App Router · TailwindCSS · shadcn/ui · TanStack Query
- **Backend/CMS:** Shopify Hydrogen (nếu chạy trên Shopify) hoặc Medusa.js / Saleor (open source headless)
- **Mobile:** React Native (Expo) hoặc native iOS/Android theo cùng design tokens

## Câu hỏi cho developer trước khi bắt đầu

1. Codebase đích đã có sẵn chưa? (Next.js? Hydrogen? Custom?)
2. Có dùng CMS nào không? (Sanity? Shopify? Contentful?)
3. Payment provider nào? (Stripe? VNPay? MoMo SDK?)
4. Locale: chỉ VI hay sẽ EN ngay từ đầu?
5. Có cần admin dashboard không (chưa được thiết kế trong batch này)?

---

**Tiếp theo:** đọc `IMPLEMENTATION_GUIDE.md` để có toàn bộ design tokens + spec, sau đó `SCREENS.md` để biết cách bóc tách từng màn hình.
