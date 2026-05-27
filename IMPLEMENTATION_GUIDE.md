# Implementation Guide — Thiên Nga Store

Tài liệu này chứa **toàn bộ design tokens** và **rules** cần thiết để tái triển khai thiết kế. Developer có thể đọc file này độc lập (không cần xem HTML) và triển khai chính xác trong codebase đích.

---

## 1. Design Tokens

### 1.1. Colors — Default palette (Champagne)

```css
/* Brand */
--tn-primary:        #8B6B43;   /* caramel — buttons, links, accents */
--tn-primary-hover:  #6F532F;
--tn-primary-press:  #5A4327;
--tn-accent:         #C9A87E;   /* champagne gold — badges, dots */
--tn-accent-soft:    #E7D7BD;   /* image placeholder background */

/* Surfaces */
--tn-bg-page:        #F5EFE8;   /* cream — outermost container, hero alt */
--tn-bg-surface:     #FFFFFF;   /* card surface, primary section bg */
--tn-bg-elevated:    #FAF5EE;   /* alt surface — summary panels, hover */

/* Foreground */
--tn-fg-1:           #2A2520;   /* primary text, dark CTAs, footer */
--tn-fg-2:           #5C544C;   /* secondary text */
--tn-fg-3:           #8E867C;   /* tertiary text, placeholders, meta */

/* Border */
--tn-border:         #E5DDD0;   /* subtle hairline */
--tn-border-strong:  #D4C9B5;   /* form inputs, dividers */

/* Semantic */
--tn-danger:         #9C2B2B;   /* sale badge, error */
--tn-success:        #4F6B3A;   /* free shipping, success state */
```

### 1.2. Alternate palettes

Triển khai tweakable theme — gắn `data-palette` attr trên `<html>` hoặc root container:

**Noir** (`data-palette="noir"`)
```css
--tn-primary: #1C1A18; --tn-primary-hover: #2A2724; --tn-accent: #9D8264;
--tn-accent-soft: #DCD1C0; --tn-bg-page: #F8F6F2; --tn-bg-elevated: #F2EFE9;
--tn-fg-1: #131211; --tn-fg-2: #4A4640; --tn-fg-3: #877F73;
--tn-border: #E4DFD7; --tn-border-strong: #C9C2B4;
```

**Rose** (`data-palette="rose"`)
```css
--tn-primary: #9E5A5A; --tn-primary-hover: #7F4747; --tn-accent: #D4A5A5;
--tn-accent-soft: #F0DBDB; --tn-bg-page: #FBF0EE; --tn-bg-elevated: #F8E7E4;
--tn-fg-1: #2B1F1F; --tn-fg-2: #5C4A4A; --tn-fg-3: #927E7E;
--tn-border: #EFDEDA; --tn-border-strong: #DCC4BF;
```

**Sage** (`data-palette="sage"`)
```css
--tn-primary: #5C7560; --tn-primary-hover: #45593F; --tn-accent: #A8B5A0;
--tn-accent-soft: #D5DDCB; --tn-bg-page: #F1F3EE; --tn-bg-elevated: #E7ECDF;
--tn-fg-1: #1F2620; --tn-fg-2: #4A544A; --tn-fg-3: #818A7E;
--tn-border: #DDE3D5; --tn-border-strong: #C0CAB5;
```

### 1.3. Typography

**Font families** (load qua `next/font` hoặc tương đương):

```css
--tn-font-display: "Cormorant Garamond", "Times New Roman", serif;
--tn-font-brand:   "Italiana", "Cormorant Garamond", serif;
--tn-font-body:    "Inter", ui-sans-serif, system-ui, sans-serif;
```

- **Cormorant Garamond** (weights 300, 400, 500, 600, 700 — italic 400, 500): editorial display, titles. **Hầu hết tiêu đề dùng `font-style: italic` weight 400-500.**
- **Italiana** (regular only): brand wordmark "THIÊN NGA", letter-spacing `0.18em`
- **Inter** (weights 400, 500, 600, 700): body, buttons, UI

**Type scale** (px / line-height):

| Class / token | Size | Line-height | Weight | Letter-spacing | Use |
|---|---|---|---|---|---|
| Hero display | 88 | 1.05 | 400 italic | -0.01em | Hero homepage |
| Display-XL | 56-64 | 1.05 | 400 italic | -0.01em | Page title (category, wishlist) |
| Display-L | 40 | 1.1 | 400 italic | -0.01em | Section title |
| Display-M | 32 | 1.1 | 500 | -0.005em | Card title, section in-flow |
| Display-S | 24-28 | 1.2 | 500 | -0.005em | Subsection |
| Display-XS | 18-22 | 1.2 | 500 | 0 | Product card title |
| Body-L | 18 | 1.5 | 400 | 0.01em | Product description |
| Body-M | 15-16 | 1.6 | 400 | 0.01em | Body paragraph |
| Body-S | 13-14 | 1.5 | 400 | 0.01em | Default UI text, button |
| Body-XS | 11-12 | 1.4 | 400-500 | 0.01-0.08em | Meta, breadcrumb |
| Eyebrow | 10-11 | 1 | 500 | 0.18-0.22em uppercase | Above titles |

**Quy tắc:**
- Tất cả tiêu đề lớn (>32px) dùng `font-style: italic` Cormorant
- Eyebrow text luôn `text-transform: uppercase` + `letter-spacing: 0.22em`
- Button text luôn `text-transform: uppercase` + `letter-spacing: 0.08em` + Inter 500
- Brand wordmark "THIÊN NGA": Italiana, `letter-spacing: 0.18em`

### 1.4. Spacing scale (4px grid)

```
0, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 120
```

Page-level padding desktop: **48px** ngang. Section padding dọc: **64-80px**.
Mobile padding: **16px** ngang.

### 1.5. Border radius

**Thiên Nga dùng radius rất nhỏ — phong cách editorial fashion:**

```
--tn-radius-button:  2px        /* buttons, inputs, badges */
--tn-radius-card:    0px        /* product cards, panels — sharp edges */
--tn-radius-pill:    9999px     /* filter chips, dots */
--tn-radius-circle:  50%        /* avatars, color swatches, close buttons */
```

**Tuyệt đối tránh** `border-radius: 8px` hoặc lớn hơn cho cards/buttons. Phong cách của Thiên Nga là sharp, editorial — không phải fluffy/SaaS.

### 1.6. Shadows

Hầu như không dùng shadow. Hệ thống dựa vào surface hierarchy (`--tn-bg-page` > `--tn-bg-surface` > `--tn-bg-elevated`) và border `1px solid var(--tn-border)`.

Trường hợp duy nhất dùng shadow:
- Sticky CTA mobile: `box-shadow: 0 -8px 24px rgba(0,0,0,0.06)` (border-top thay thế cũng OK)
- Dropdown/popover: `box-shadow: 0 8px 28px rgba(0,0,0,0.18)`

### 1.7. Motion

- Hover transitions: `transition: all 180ms cubic-bezier(0.2, 0, 0, 1)` hoặc `ease`
- Image hover zoom: `transition: transform 600ms ease`
- Hover bg-color shift: ~120-180ms
- Không dùng bounce, không dùng lottie, không dùng spring physics

### 1.8. Density (tweakable)

Triển khai 3 mức density qua `data-density` attr:

| Token | compact | default | spacious |
|---|---|---|---|
| `--tn-density-pad` | 14px | 24px | 32px |
| `--tn-density-gap` | 12px | 20px | 28px |
| `--tn-density-card-pad` | 10px | 16px | 22px |

Phần lớn UI dùng spacing scale cố định; density chỉ áp dụng cho các vùng có biến này.

---

## 2. Components — Spec chi tiết

### 2.1. Button

**Primary (dark CTA)**
```
background: var(--tn-primary);  /* hoặc var(--tn-fg-1) cho variant đen */
color: white;
padding: 14px 26px;
font: 500 14px/1 Inter;
letter-spacing: 0.08em;
text-transform: uppercase;
border: 0;
border-radius: 2px;
transition: background 180ms;

hover: background: var(--tn-primary-hover)
press: background: var(--tn-primary-press)
disabled: opacity: 0.5
```

**Outline**
```
background: transparent;
color: var(--tn-fg-1);
border: 1px solid var(--tn-fg-1);
/* same padding/typography */

hover: background: var(--tn-fg-1); color: white;
```

**Ghost**
```
background: transparent;
color: var(--tn-fg-1);
padding: 10px 14px;
border: 0;

hover: background: var(--tn-bg-elevated);
```

**Size small** — `padding: 9px 14px; font-size: 11px; letter-spacing: 0.14em;`

### 2.2. Input

```
font: 400 14px Inter;
padding: 13px 14px;
border: 1px solid var(--tn-border-strong);
background: var(--tn-bg-surface);
border-radius: 2px;
color: var(--tn-fg-1);
outline: none;

focus: border-color: var(--tn-fg-1);  /* không glow, không ring */
placeholder: color: var(--tn-fg-3);
```

### 2.3. Badge

```
display: inline-flex;
padding: 5px 9px;
font: 500 10px/1 Inter;
letter-spacing: 0.16em;
text-transform: uppercase;
border-radius: 2px;
```

Variants:
- `dark` — bg: `var(--tn-fg-1)`, color: white
- `sale` — bg: `var(--tn-danger)`, color: white
- `new` — bg: white, color: `var(--tn-fg-1)`, border: `1px solid var(--tn-fg-1)`
- `gold` — bg: `var(--tn-accent)`, color: `var(--tn-fg-1)`

### 2.4. Product card (CORE)

```
width: auto (grid item)
display: flex; flex-direction: column; gap: 12px;
cursor: pointer;

Image wrapper:
  aspect-ratio: 3 / 4
  background: var(--tn-accent-soft)   ← placeholder color
  overflow: hidden
  position: relative

Image:
  object-fit: cover
  hover: transform: scale(1.02) over 600ms

Badge (sale/new): position: absolute; top: 12px; left: 12px;
Heart button: position: absolute; top: 12px; right: 12px;
  36×36, background: rgba(255,255,255,0.92), border-radius: 50%

Quick-add button (hover only):
  position: absolute; bottom: 0; left: 0; right: 0;
  background: var(--tn-fg-1); color: white;
  padding: 12px; font-size: 11px; letter-spacing: 0.18em; uppercase
  transform: translateY(100%);
  transition: transform 250ms;
  card:hover ↦ translateY(0)

Below image:
  Eyebrow (collection name): font-size: 10px; letter-spacing: 0.22em; uppercase; color: var(--tn-fg-2)
  Title: Cormorant 18px, weight 500
  Price row:
    Current: 14px Inter weight 600
    Old (line-through): 13px, color: var(--tn-fg-3)
```

### 2.5. Header (desktop)

Top announcement strip:
- `background: var(--tn-fg-1); color: white;`
- `text-align: center; font-size: 12px; padding: 8px 16px;`
- `letter-spacing: 0.14em; text-transform: uppercase;`
- Content: "Miễn phí vận chuyển toàn quốc cho đơn hàng từ 1.500.000đ · Đổi trả 14 ngày"

Main bar:
- `display: grid; grid-template-columns: 1fr auto 1fr;`
- `padding: 20px 48px; background: white; border-bottom: 1px solid var(--tn-border);`
- Center: Logo (wordmark)
- Left/Right: nav items (font 13px, gap 28px)
- Right cluster also has: search icon, user icon, bag icon with count badge

Mobile equivalent: thanh đơn hàng ngang, menu hamburger trái + logo center + search + bag phải.

### 2.6. Footer

```
background: var(--tn-fg-1);
color: rgba(255, 255, 255, 0.85);
padding: 64px 48px 24px;

grid: 2fr 1fr 1fr 1fr 1fr  (5 columns)
  - Col 1: Logo + description + social icons
  - Col 2-5: link categories (Mua sắm, Hỗ trợ, Về Thiên Nga, Pháp lý)

Bottom strip: border-top 1px rgba(white, 0.12), font-size: 11px, opacity: 0.55
  - Left: © copyright
  - Right: payment methods (VISA · MASTERCARD · MOMO · ZALOPAY · COD)
```

### 2.7. Flash sale strip

- `background: var(--tn-fg-1); color: white; padding: 32px 48px;`
- Flame icon (color: `var(--tn-accent)`) + eyebrow "FLASH SALE · HÔM NAY"
- Title: Cormorant 24px "Giảm đến *40%* · 36 thiết kế chọn lọc"
- Countdown: 3 unit cards (Giờ, Phút, Giây) — Cormorant 28px số, Inter 9px label
- CTA: button bg `var(--tn-accent)`, color `var(--tn-fg-1)`

### 2.8. Stepper (quantity)

```
display: inline-flex;
border: 1px solid var(--tn-border-strong);
height: 40px (mobile: 32px)

button: width 36px, transparent bg, hover: var(--tn-bg-elevated)
display: 30px min-width, text-align: center, font 14px weight 500
```

### 2.9. Color swatch picker

```
size: 36px circle (PDP) / 28px (filter)
border-radius: 50%;
border: 1px solid var(--tn-border) (default)
       2px solid var(--tn-fg-1) + inner-shadow 0 0 0 2px white (selected)
cursor: pointer
gap between swatches: 10px
```

### 2.10. Size selector

```
Grid: repeat(5, 1fr), gap 8px
Each cell:
  padding: 14px 0;
  border: 1px solid var(--tn-border-strong) (default)
                    var(--tn-fg-1) (selected)
  background: transparent (default), var(--tn-fg-1) (selected)
  color: var(--tn-fg-1) (default), white (selected)
  font: 14px Inter

Sold-out:
  text-decoration: line-through;
  color: var(--tn-fg-3);
  background: var(--tn-bg-elevated);
  cursor: not-allowed;
```

### 2.11. Stepper (checkout step indicator)

3 dots `28×28 circle` connected by `1px line` horizontal:
- Active: `bg: var(--tn-fg-1); color: white`
- Completed: same as active, content = checkmark icon
- Inactive: `border: 1px solid var(--tn-border-strong); color: var(--tn-fg-3)`

### 2.12. Voucher chip

```
display: inline-flex; align-items: center; gap: 6px;
padding: 5px 10px;
background: white;
border: 1px dashed var(--tn-primary);
color: var(--tn-primary);
font-size: 11px; font-weight: 500;
```

### 2.13. Star rating

5-icon row, gap 2px, color `var(--tn-accent)`. Filled = filled star, empty = stroke star. Size 12px (in card) or 18px (in review block).

---

## 3. Layout patterns

### 3.1. Desktop page shell

```
<header>  ← sticky top (optional)
<announcement bar>
<main nav bar>

<hero / section>  ← full-bleed possible
<content sections>  ← padding: 64-80px 48px

<footer>  ← dark, full-bleed
```

Max content width: **không có max-width cứng** — content stretches to viewport with `padding: 0 48px`. Hero sections có thể full-bleed.

Section spacing: ít nhất 64px giữa các section lớn. Trong section: 32-48px giữa các block.

### 3.2. Mobile shell (390 × 844)

- Status bar: 38px chiều cao reserved
- Top bar: 48px (menu + logo + search/bag)
- Bottom nav: 64px (4 icons: Home, Categories, Wishlist, Account) — `position: fixed; bottom: 0`
- Content scrolls between

### 3.3. Image placeholder rule

Khi không có hình thực:
- Background: `var(--tn-accent-soft)` (champagne) hoặc tone tương ứng theo palette
- Aspect ratio `3/4` cho product, `16/9` cho banner, `1/1` cho icon tile

---

## 4. Vietnamese copy guide

**Tone:** Sang trọng, gần gũi, ấm áp. Không dùng từ Anh hóa nếu có từ Việt tương đương đẹp.

**Ưu tiên dùng:**
- "Bộ sưu tập" (không "Collection")
- "Quý cô" (không "Lady" / "Madam")
- "Maison" — OK dùng cho brand context (định vị Pháp)
- "Lookbook" — OK (đã quen)
- "Voucher", "Sale", "Flash sale" — OK
- "Thiết kế" thay cho "sản phẩm" khi có thể (sang hơn)
- "Tinh tế", "thanh lịch", "chế tác thủ công" — keywords

**Format:**
- Giá: `2.450.000đ` (chấm phân cách hàng nghìn, "đ" không cách)
- Discount: `-16%` hoặc `Giảm 40%`
- Phone: `0912 345 678` (cách 4-3-3)

**Sample copy đã có sẵn** (lifted from designs — có thể tái sử dụng):

- Tagline: "Quý cô của những buổi sớm mai"
- Brand promise: "Thời trang công sở thanh lịch dành cho người phụ nữ hiện đại. Chế tác thủ công tại Hà Nội."
- Press quote: "Thiên Nga đã định nghĩa lại trang phục công sở cho phụ nữ Việt Nam — với sự tinh tế của Paris và tinh thần của Sài Gòn." — ELLE Việt Nam

---

## 5. State management & data shape

### Product

```ts
type Product = {
  id: string;
  name: string;          // "Đầm midi Aurelie"
  collection: string;    // "Bộ sưu tập Thu 2026"
  price: number;         // VND, no decimals — e.g. 2680000
  oldPrice?: number;
  img: string;           // primary image URL
  gallery?: string[];    // 4-6 images for PDP
  tag?: 'sale' | 'new';
  color: string;         // currently selected color name
  colors?: { name: string; hex: string }[];  // for PDP
  sizes?: { size: string; available: boolean }[];
  sku?: string;
  rating?: number;       // 0-5
  reviews?: number;
  sold?: number;
  description?: string;
  material?: string;
};
```

### Cart item

```ts
type CartItem = Product & {
  size: string;
  color: string;     // selected color name
  qty: number;
};
```

### Order

```ts
type Order = {
  id: string;           // "TN-2026-0892"
  date: Date;
  items: CartItem[];
  status: 'pending' | 'shipping' | 'delivered' | 'cancelled';
  total: number;
  shipping: { address: string; method: string };
  payment: { method: 'card' | 'momo' | 'zalopay' | 'cod' | 'transfer'; status: string };
};
```

### Customer

```ts
type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'basic' | 'silver' | 'platinum' | 'diamond';
  totalSpent: number;
  points: number;
  addresses: Address[];
  wishlist: string[];   // product ids
  vouchers: Voucher[];
};
```

---

## 6. Responsive breakpoints

```
Mobile:  0 - 767px      (390 base)
Tablet:  768 - 1023px   (đề xuất scale grid 4→3→2 cols)
Desktop: 1024px+        (1440 base)
```

Quy tắc đơn giản:
- Grid 4 col desktop → 2 col tablet → 2 col mobile (product cards)
- Sidebar filter desktop → drawer/modal mobile
- 2-col cart layout desktop → stacked mobile
- 3-col footer desktop → accordion mobile

---

## 7. Accessibility

- Tất cả icon-only buttons cần `aria-label` (e.g., heart, bag, search, close)
- Form inputs cần `<label>` thực sự (not just placeholder)
- Color contrast: text trên `--tn-bg-page` (#F5EFE8) phải đủ AA — đã verify với `--tn-fg-1` và `--tn-fg-2`
- Focus visible: dùng `outline: 2px solid var(--tn-fg-1); outline-offset: 2px` cho keyboard nav (cần thêm — chưa có trong mock)
- Quick-add (chỉ hiển thị khi hover) cần có khả năng truy cập keyboard — thêm focus-within hoặc nút thường trực trên mobile

---

## 8. Implementation checklist

### Phase 1 — Tokens & foundation
- [ ] Setup font loading (Cormorant, Italiana, Inter) với Vietnamese subset
- [ ] CSS variables (color + spacing + radius + density)
- [ ] Tailwind config (extend theme từ tokens) nếu dùng Tailwind
- [ ] Palette switching mechanism (data attr trên html/root)
- [ ] Reset + base styles + container

### Phase 2 — Atoms
- [ ] Button (primary, outline, ghost, sm)
- [ ] Input + Select + Textarea
- [ ] Badge (4 variants)
- [ ] Star rating display
- [ ] Stepper (quantity)
- [ ] Icon system (port hoặc dùng phosphor)

### Phase 3 — Molecules
- [ ] ProductCard (with quick-add hover)
- [ ] CategoryCard (image + overlay text)
- [ ] VoucherCard (3 variants: dark / light / gold)
- [ ] OrderRow (account dashboard)
- [ ] PriceDisplay (current + old + savings badge)
- [ ] Countdown timer (h:m:s)

### Phase 4 — Organisms
- [ ] Header (desktop + mobile)
- [ ] Footer (desktop + mobile)
- [ ] Hero (image + gradient + content overlay)
- [ ] Flash sale strip
- [ ] Filter sidebar
- [ ] Checkout step indicator
- [ ] Reviews block

### Phase 5 — Pages (theo thứ tự ưu tiên)
1. Homepage
2. Category (listing + filter)
3. PDP (gallery + variant picker + reviews)
4. Cart
5. Checkout (3 bước)
6. Search results
7. Wishlist
8. Account dashboard

### Phase 6 — Mobile
- [ ] Tất cả pages trên với mobile layout
- [ ] Sticky CTA bars (PDP, Cart, Checkout)
- [ ] Bottom nav bar
- [ ] Filter drawer thay cho sidebar

### Phase 7 — Hooked up
- [ ] Real product data từ CMS/headless commerce
- [ ] Cart state (Zustand / Redux / React Context)
- [ ] Auth (login, signup, password reset)
- [ ] Payment integration
- [ ] Order tracking
- [ ] Email notifications
- [ ] Analytics

---

## 9. Câu hỏi mở / quyết định kiến trúc

1. **CMS choice:** Hydrogen + Shopify? Medusa? Saleor? Custom?
2. **Image hosting:** Cloudinary? Shopify CDN? Cloudflare Images?
3. **Search:** Algolia? Typesense? Elasticsearch? Built-in?
4. **i18n:** Sẽ làm EN khi nào — ngay từ đầu hay sau?
5. **PWA:** Có cần installable không?
6. **A/B test:** Có cần infra cho A/B test ngay không?

Khuyến nghị thảo luận với team trước khi viết line code đầu tiên.
