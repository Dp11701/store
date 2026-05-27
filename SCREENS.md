# Screens — Thiên Nga Store

Bóc tách chi tiết từng màn hình. Mỗi mục bao gồm: mục đích, URL route đề xuất, layout, các block thành phần, copy chính, và source file để tham khảo.

---

## DESKTOP — 1440px wide

### 01 · Homepage (`/`)

**Source:** `source/screens/Homepage.jsx`

**Mục đích:** Cửa ngõ thương hiệu — giới thiệu BST mới, đẩy flash sale, dẫn dắt khách vào các danh mục/sản phẩm.

**Sections (theo thứ tự dọc):**

| # | Section | Mô tả | Note |
|---|---|---|---|
| 1 | **Header** | Announcement bar (đen) + main nav | Sticky tuỳ chọn |
| 2 | **Hero** | Full-bleed 720px height, image + gradient overlay trái → phải. Eyebrow + display title (Cormorant italic 88px, 3 dòng) + paragraph + 2 CTAs. Slide dots ở giữa-dưới. | 4 slides có thể swipe |
| 3 | **Flash sale strip** | Đen, flame icon + countdown 3-unit + CTA | Countdown thực-thời gian |
| 4 | **Category shortcuts** | Grid 4 cột, mỗi tile aspect 3/4, image + gradient + text overlay | Hover: image zoom |
| 5 | **New in grid** | Title + filter tabs + 4-col product grid | Tab: All / Áo / Đầm / Vest / Phụ kiện |
| 6 | **Editorial split** | 50/50, text trái + image phải, "Lookbook · Tập 12" | Có CTA "Xem video" với play icon |
| 7 | **Bestsellers** | 4-col grid + section title + subtitle | |
| 8 | **Press quote** | Đen full-bleed, swan icon + quote 36px italic + outlet credit + press logos row | Quote ELLE Việt Nam |
| 9 | **Trust badges** | 4 cột: Giao hàng / Đổi trả / Chế tác / Gói quà | Icon + title + desc |
| 10 | **Newsletter** | Cream bg, eyebrow + title + paragraph + email input + CTA | "Maison Letter" |
| 11 | **Footer** | Đen 5-col layout | |

**Tổng chiều cao:** ~3400px

---

### 02 · Category — Listing (`/danh-muc/dam-cong-so`)

**Source:** `source/screens/Category.jsx`

**Mục đích:** Khám phá sản phẩm theo danh mục, lọc và sắp xếp.

**Layout:** `grid-template-columns: 240px 1fr` — sidebar filter + main grid.

**Blocks:**

1. **Breadcrumb** — `Trang chủ / Đầm / Đầm công sở`
2. **Hero strip** — eyebrow "132 thiết kế" + title "Đầm công sở" (Cormorant italic 56px) + paragraph
3. **Filter sidebar** (sticky desktop):
   - Categories with checkbox + count
   - Bộ sưu tập
   - Màu sắc (color swatch grid)
   - Kích thước (5-col grid XS-XL)
   - Khoảng giá (dual-range slider)
   - Tình trạng (Sale / New in / Còn hàng)
4. **Toolbar** — active filter chips (deletable) + result count + sort dropdown + view toggle (grid/list)
5. **Product grid** — 3 cột với ProductCard
6. **Pagination** — Trước / 1 2 3 4 5 … 15 / Sau

**Mobile:** Filter chuyển thành drawer modal (bottom sheet preferred).

---

### 03 · Product Detail Page — PDP (`/san-pham/dam-midi-aurelie`)

**Source:** `source/screens/PDP.jsx`

**Mục đích:** Thuyết phục mua — đầy đủ thông tin, social proof, urgency.

**Layout top:** `grid-template-columns: 64px 1fr 460px` — thumbs + main image + detail panel.

**Blocks:**

1. **Breadcrumb**
2. **Image section:**
   - Vertical thumb strip (4 ảnh, 64px wide)
   - Main image aspect 3/4 với sale badge top-left + heart button top-right
3. **Detail panel:**
   - Eyebrow (collection)
   - Title — Cormorant 36px weight 500
   - Star rating + rating value + review count + sold count
   - Price row — current (32px Cormorant primary color) + old (line-through) + savings badge (gold)
   - **Flash sale block** — đen, countdown
   - **Color picker** — 4 swatches, label "Màu: Nâu hạt dẻ"
   - **Size picker** — 5-cell grid, size guide link
   - **Qty stepper + Primary CTA** "Thêm vào giỏ · 2.680.000đ" (full width)
   - **Secondary CTA** outline "Mua ngay với 1 chạm"
   - **Voucher row** — icon + code + condition + "Lưu mã" button
   - **Trust row** — truck/return/store availability với icons
4. **Description tabs section** — 4 tabs (Chi tiết / Chất liệu / Size / Reviews); content: 1.4fr text + 1fr image
   - Title + 2 paragraphs about design story
   - 2-col attribute grid (6 attributes: chất liệu, xuất xứ, lót, phù hợp, chiều cao mẫu, SKU)
5. **Reviews section** — 300px summary col + reviews col
   - Summary: 4.9/5 hero + star rating + breakdown bars (5→1 stars)
   - Reviews: name + verified badge + size/color + star + text + date
6. **Related products** — "Có thể bạn cũng thích" + 4-col grid

---

### 04 · Cart (`/gio-hang`)

**Source:** `source/screens/Cart.jsx`

**Mục đích:** Review trước khi thanh toán, có thể chỉnh số lượng/xoá item.

**Layout:** `grid-template-columns: 1fr 420px` — items + sticky summary.

**Blocks:**

1. **Hero strip** — eyebrow "Bước 1 / 3" + title "Giỏ hàng của bạn" + meta "3 sản phẩm · Vẫn còn chỗ cho một chiếc đầm nữa ♡"
2. **Step indicator** — 3 dots horizontal: Giỏ hàng (active) · Thông tin · Thanh toán
3. **Free shipping progress bar** — icon + message + filled bar
4. **Item table:**
   - Header row: Sản phẩm / / Số lượng / Thành tiền /
   - Each row: 120px image + info col + stepper col + price col + remove button
   - Info: collection eyebrow + title + color/size meta + Save to wishlist link + Edit link
5. **Gift wrap upsell** — banner + toggle switch
6. **Continue shopping link** — "← Tiếp tục mua sắm"
7. **Sticky summary aside:**
   - Title "Tóm tắt đơn hàng"
   - Voucher input + apply button + active voucher chip
   - Subtotal (with old price strikethrough) / voucher discount / shipping / total
   - Primary CTA "Tiến hành thanh toán →"
   - Lock icon + payment methods text

---

### 05 · Checkout (`/thanh-toan`)

**Source:** `source/screens/Checkout.jsx`

**Mục đích:** Hoàn tất đơn hàng — thông tin liên hệ, địa chỉ, vận chuyển, thanh toán.

**Layout:** `grid-template-columns: 1fr 440px` — forms + sticky order summary.

**Blocks (left col):**

1. **Contact info form** — họ tên + phone (2-col) + email (full) + "Đã có tài khoản? Đăng nhập" link + newsletter consent checkbox
2. **Shipping address form** — Tỉnh / Quận / Phường (3-col) + đường + ghi chú + "Lưu địa chỉ" checkbox
3. **Shipping method** — 4 radio cards (Giao nhanh / tiêu chuẩn / siêu tốc / nhận tại showroom). Mỗi card: title + subtitle + price (+ "Khuyên dùng" badge gold cho option mặc định)
4. **Payment method** — 2-col radio cards (6 options: VISA/Master, MoMo, ZaloPay, Bank transfer, COD, Trả góp)
5. **Card form** (visible khi chọn VISA) — số thẻ + MM/YY + CVC + tên (3-col)

**Right sticky summary:**
- Title "Đơn hàng của bạn"
- Mini item list (image 64px thumbnail + qty badge + name + variant + price)
- Divider + breakdown (subtotal, voucher, shipping, VAT)
- Total (Cormorant 26px primary)
- Primary CTA "Đặt hàng · 5.820.000đ"
- Terms agreement footnote

---

### 06 · Account dashboard (`/tai-khoan`)

**Source:** `source/screens/Account.jsx`

**Mục đích:** Customer self-service — đơn hàng, thông tin, vouchers, membership.

**Layout:** `grid-template-columns: 240px 1fr` — left nav + main.

**Blocks:**

1. **Hero strip** — "Tài khoản" eyebrow + "Xin chào, Phương Linh" title + membership tier badge (đen, swan icon + "Hạng Bạch Kim")
2. **Side nav:**
   - User card: avatar (initials in circle 72×72) + name + member since
   - Nav: Tổng quan (active) / Đơn hàng / Địa chỉ / Yêu thích / Voucher / Thông tin / Bảo mật
   - Đăng xuất link
3. **Main:**
   - **4 stat cards** — Đơn hàng / Điểm thưởng / Voucher / Đã chi tiêu (Cormorant 32px số)
   - **Tier progress card** — đen gradient, "Còn 11.6M để lên hạng Kim Cương" + progress bar (Bạch Kim 25M → Kim Cương 50M)
   - **Recent orders** — 3 rows: image stack + date/id + items/total + status + detail button
   - **My vouchers** — 3-col grid với voucher cards (1 dark, 2 light)

---

### 07 · Wishlist (`/yeu-thich`)

**Source:** `source/screens/Wishlist.jsx`

**Mục đích:** Lưu sản phẩm yêu thích, dễ quay lại mua.

**Blocks:**

1. **Hero strip** — eyebrow "8 thiết kế đã lưu" + title "Danh sách yêu thích" + subtitle
2. **Toolbar** — filter chips (Tất cả / Có sẵn / Đang sale / Hết hàng) + share link + "Thêm tất cả vào giỏ" button
3. **Grid 4-col** — ProductCard variants:
   - Normal: heart filled (red), quick-add button always visible
   - Sold out: grayscale + "Hết hàng" overlay + button đổi thành "⚐ Báo khi có hàng"
   - Footer per card: "Lưu X ngày trước" timestamp
4. **Suggestions section** — "Bạn có thể thích những điều này" + 4-col grid

---

### 08 · Search results (`/tim-kiem?q=...`)

**Source:** `source/screens/Search.jsx`

**Mục đích:** Hiển thị kết quả tìm kiếm phong phú — sản phẩm + bộ sưu tập + nhật ký.

**Blocks:**

1. **Search bar** — large input centered, max-width 820px, Cormorant italic placeholder
2. **Popular searches** — chip row dưới input
3. **Result summary** — "Kết quả cho *'đầm midi lụa'*" Cormorant 28px + count + sort
4. **Type filter chips** — Sản phẩm (42) / Bộ sưu tập (4) / Nhật ký (6) / Lookbook (2)
5. **Collections row** — 4-col, mỗi tile aspect 16/9 với title + count
6. **Products grid** — 4-col, 8 items + filter pills inline
7. **CTA bottom** — "Xem tất cả 42 kết quả →"

---

## MOBILE — iOS 390 × 844

### M01 · Mobile Homepage

**Source:** `source/screens/MobileScreens.jsx` — `HomeMobile`

- Hero full-bleed 540px height với image + dark gradient bottom + status bar overlay (white text)
- Flash sale strip (compact, single line)
- Category horizontal scroll (5 items, 84×100 image tiles)
- Product grid 2-col
- Bottom nav fixed: Trang chủ / Danh mục / Yêu thích / Của tôi

### M02 · Mobile Category

**Source:** `MobileScreens.jsx` — `CategoryMobile`

- Top bar (back arrow + title)
- Filter & sort summary row (Lọc · 3 / Nổi bật)
- Active filter chips horizontal scroll
- Product grid 2-col

### M03 · Mobile PDP

**Source:** `MobileScreens.jsx` — `PDPMobile`

- Image 480px height + dots indicator + sale badge + heart button
- Title + rating row
- Price + flash sale tile
- Color swatches (4 circles)
- Size grid 5-col
- Voucher row compact
- Trust row icons
- Description teaser ("Xem thêm" link)
- **Sticky bottom CTA bar:** heart icon button + "Thêm vào giỏ" outline + "Mua ngay" primary

### M04 · Mobile Cart

**Source:** `MobileScreens.jsx` — `CartMobile`

- Top bar (back + title "Giỏ hàng · 3")
- Free shipping progress
- Item rows: 88px image thumb + name/variant + stepper + price (right aligned)
- Voucher row (chevron right)
- Summary block
- **Sticky bottom:** Total (left) + "Thanh toán →" primary CTA

### M05 · Mobile Checkout

**Source:** `MobileScreens.jsx` — `CheckoutMobile`

- Top bar
- Step indicator (compact horizontal)
- Address card with "Đổi" link
- Items collapsed (image strip)
- Shipping radio cards
- Payment radio cards (3 options compact)
- Summary block
- **Sticky bottom:** "Đặt hàng · 5.820.000đ" primary CTA + secure payment icon line

---

## Component reuse map

Components này được dùng ở >2 màn hình — nên implement first và tái sử dụng:

| Component | Dùng ở |
|---|---|
| **Header** | All desktop pages |
| **Footer** | All desktop pages |
| **MobileTopBar** | All mobile pages |
| **MobileBottomNav** | Home, Category mobile |
| **ProductCard** | Homepage, Category, PDP related, Wishlist, Search |
| **Stars** | PDP, ProductCard (potentially), Reviews |
| **Countdown** | Homepage flash, PDP flash |
| **Stepper (qty)** | Cart, PDP |
| **Step indicator** | Cart, Checkout |
| **Voucher chip / row** | PDP, Cart, Account, Mobile PDP/Cart |
| **Filter chip** | Category, Wishlist, Search |
| **Size selector** | PDP, Category filter |
| **Color swatch picker** | PDP, Category filter |
| **Icon system** | Mọi nơi |

---

## Suggested page routing (Next.js App Router)

```
app/
├── page.tsx                              ← Homepage
├── danh-muc/
│   └── [slug]/page.tsx                   ← Category
├── san-pham/
│   └── [slug]/page.tsx                   ← PDP
├── gio-hang/page.tsx                     ← Cart
├── thanh-toan/
│   ├── page.tsx                          ← Checkout step 1 (info)
│   ├── van-chuyen/page.tsx               ← Step 2
│   └── thanh-toan/page.tsx               ← Step 3
├── tai-khoan/
│   ├── page.tsx                          ← Account dashboard
│   ├── don-hang/[id]/page.tsx
│   ├── dia-chi/page.tsx
│   └── ...
├── yeu-thich/page.tsx                    ← Wishlist
├── tim-kiem/page.tsx                     ← Search results
└── layout.tsx                            ← Header + Footer wrapper
```

---

**Trở lại:** [`README.md`](./README.md) · [`IMPLEMENTATION_GUIDE.md`](./IMPLEMENTATION_GUIDE.md)
