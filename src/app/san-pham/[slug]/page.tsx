'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Badge, { StarRating } from '@/components/ui/Badge';
import ProductCard from '@/components/common/ProductCard';
import { Countdown } from '@/components/ui/Countdown';
import { PRODUCTS, REVIEWS, getProductById } from '@/data/mock';
import { formatVND } from '@/lib/utils';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { cn } from '@/lib/utils';

// Flash sale ends in ~4 hours
const FLASH_SALE_END = new Date(Date.now() + 4 * 3_600_000);

// Tabs
const TABS = ['Chi tiết', 'Chất liệu', 'Size', 'Đánh giá'] as const;
type Tab = (typeof TABS)[number];

// ── Attribute row ────────────────────────────────────────────────────────────
function AttrRow({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="flex gap-4 py-3 border-b border-[var(--tn-border)] last:border-0">
      <dt className="text-[13px] text-[var(--tn-fg-3)] w-36 flex-shrink-0">{label}</dt>
      <dd className="text-[13px] text-[var(--tn-fg-1)]">{value}</dd>
    </div>
  );
}

// ── Reviews summary bar ──────────────────────────────────────────────────────
function RatingBar({ star, count, total }: Readonly<{ star: number; count: number; total: number }>) {
  const pct = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-[12px] text-[var(--tn-fg-2)] w-4 text-right">{star}</span>
      <div className="flex-1 h-[3px] bg-[var(--tn-border)] rounded-pill overflow-hidden">
        <div
          className="h-full bg-[var(--tn-accent)] rounded-pill"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[11px] text-[var(--tn-fg-3)] w-4">{count}</span>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
interface PDPPageProps {
  params: { slug: string };
}

export default function PDPPage({ params }: PDPPageProps) {
  const productId = params.slug.startsWith('pdp-')
    ? params.slug
    : `pdp-${params.slug.split('-').pop() ?? '001'}`;

  const product = getProductById(productId) ?? PRODUCTS[0];
  const reviews = REVIEWS.filter((r) => r.productId === product.id);

  const cart     = useCartStore();
  const wishlist = useWishlistStore();
  const isWishlisted = wishlist.hasItem(product.id);

  const [mainImg,      setMainImg]      = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? '');
  const [selectedSize,  setSelectedSize]  = useState(
    product.sizes.find((s) => s.available)?.size ?? ''
  );
  const [qty,           setQty]           = useState(1);
  const [savedVoucher,  setSavedVoucher]  = useState(false);
  const [activeTab,     setActiveTab]     = useState<Tab>('Chi tiết');
  const [addedMsg,      setAddedMsg]      = useState(false);

  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  // Rating breakdown
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : product.rating;

  function handleAddToCart() {
    cart.addItem(product, selectedColor, selectedSize, qty);
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2_000);
  }

  function handleWishlist() {
    if (isWishlisted) wishlist.removeItem(product.id);
    else wishlist.addItem(product);
  }

  const allImages = product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="bg-[var(--tn-bg-page)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 md:py-10">

        {/* Breadcrumb */}
        <nav className="flex gap-2 mb-8 text-[12px] text-[var(--tn-fg-3)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--tn-fg-1)] transition-colors">Trang chủ</Link>
          <span>/</span>
          <Link href="/danh-muc/dam-cong-so" className="hover:text-[var(--tn-fg-1)] transition-colors">Đầm</Link>
          <span>/</span>
          <span className="text-[var(--tn-fg-1)]">{product.title}</span>
        </nav>

        {/* ── TOP: 3-column grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-[64px_1fr_460px] gap-4 md:gap-6 mb-16 md:mb-20">

          {/* Col 1 — Vertical thumb strip (desktop only) */}
          <div className="hidden md:flex flex-col gap-2">
            {allImages.slice(0, 6).map((img, i) => (
              <button
                key={i}
                onClick={() => setMainImg(i)}
                className={cn(
                  'relative w-16 aspect-[3/4] overflow-hidden transition-all duration-fast flex-shrink-0',
                  mainImg === i
                    ? 'ring-[1.5px] ring-[var(--tn-fg-1)] ring-offset-1'
                    : 'opacity-60 hover:opacity-90'
                )}
                aria-label={`Xem ảnh ${i + 1}`}
              >
                <Image
                  src={img}
                  alt={`${product.title} — ảnh ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Col 2 — Main image */}
          <div>
            <div className="relative aspect-[3/4] bg-[var(--tn-accent-soft)] overflow-hidden">
              <Image
                src={allImages[mainImg] ?? allImages[0]}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Sale badge */}
              {product.isSale && (
                <Badge variant="sale" className="absolute top-4 left-4">
                  SALE -{discountPct}%
                </Badge>
              )}
              {/* Wishlist button */}
              <button
                onClick={handleWishlist}
                aria-label={isWishlisted ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
                className="absolute top-4 right-4 w-11 h-11 rounded-circle
                           bg-white/90 hover:bg-white flex items-center justify-center
                           transition-all duration-fast"
              >
                <svg
                  className={cn('w-5 h-5', isWishlisted
                    ? 'fill-[var(--tn-danger)] text-[var(--tn-danger)]'
                    : 'fill-none stroke-[var(--tn-fg-1)]'
                  )}
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  aria-hidden
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* Mobile thumb row */}
            <div className="md:hidden flex gap-2 mt-2 overflow-x-auto pb-1">
              {allImages.slice(0, 6).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImg(i)}
                  className={cn(
                    'relative w-16 h-[85px] flex-shrink-0 overflow-hidden',
                    mainImg === i
                      ? 'ring-[1.5px] ring-[var(--tn-fg-1)] ring-offset-1'
                      : 'opacity-60'
                  )}
                >
                  <Image src={img} alt={`Ảnh ${i + 1}`} fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Col 3 — Detail panel */}
          <div className="flex flex-col gap-5">
            {/* Collection eyebrow */}
            <p className="text-eyebrow text-[var(--tn-primary)]">{product.collection}</p>

            {/* Title */}
            <h1 className="font-display italic text-[32px] md:text-[36px] font-medium
                           text-[var(--tn-fg-1)] leading-tight -mt-2">
              {product.title}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3 flex-wrap">
              <StarRating rating={avgRating} size="sm" />
              <span className="text-[14px] font-medium text-[var(--tn-fg-1)]">
                {avgRating.toFixed(1)}/5
              </span>
              <span className="text-[13px] text-[var(--tn-fg-3)]">
                ({reviews.length || product.reviews} đánh giá)
              </span>
              <span className="text-[13px] text-[var(--tn-fg-3)]">· {product.sold} đã bán</span>
            </div>

            {/* Price */}
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] text-[var(--tn-primary)] leading-none">
                  {formatVND(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-[16px] text-[var(--tn-fg-3)] line-through">
                    {formatVND(product.originalPrice)}
                  </span>
                )}
              </div>
              {discountPct > 0 && product.originalPrice && (
                <div className="mt-2">
                  <Badge variant="gold">
                    Tiết kiệm {formatVND(product.originalPrice - product.price)}
                  </Badge>
                </div>
              )}
            </div>

            {/* Flash sale block */}
            <div className="bg-[var(--tn-fg-1)] text-white p-4">
              <p className="text-eyebrow text-[var(--tn-accent)] mb-3 flex items-center gap-1.5">
                <span aria-hidden>🔥</span> Flash Sale · Kết thúc sau
              </p>
              <Countdown endDate={FLASH_SALE_END} size="sm" />
            </div>

            {/* Color picker */}
            {product.colors.length > 0 && (
              <div>
                <p className="text-[13px] font-medium text-[var(--tn-fg-1)] mb-3">
                  Màu: <strong>{selectedColor}</strong>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      style={{ backgroundColor: c.code }}
                      aria-label={c.name}
                      aria-pressed={selectedColor === c.name}
                      className={cn(
                        'w-9 h-9 rounded-circle transition-all duration-fast',
                        selectedColor === c.name
                          ? 'ring-2 ring-[var(--tn-fg-1)] ring-offset-2'
                          : 'ring-1 ring-[var(--tn-border)] hover:ring-[var(--tn-border-strong)]'
                      )}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size picker */}
            {product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[13px] font-medium text-[var(--tn-fg-1)]">Kích thước</p>
                  <button className="text-[12px] text-[var(--tn-primary)] underline underline-offset-2">
                    Hướng dẫn chọn size
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.size}
                      onClick={() => s.available && setSelectedSize(s.size)}
                      disabled={!s.available}
                      aria-label={`Size ${s.size}${!s.available ? ' — hết hàng' : ''}`}
                      aria-pressed={selectedSize === s.size}
                      className={cn(
                        'py-[14px] text-[14px] border transition-all duration-fast',
                        selectedSize === s.size
                          ? 'bg-[var(--tn-fg-1)] text-white border-[var(--tn-fg-1)]'
                          : 'border-[var(--tn-border-strong)] text-[var(--tn-fg-1)] hover:border-[var(--tn-fg-1)]',
                        !s.available && 'line-through text-[var(--tn-fg-3)] bg-[var(--tn-bg-elevated)] cursor-not-allowed'
                      )}
                    >
                      {s.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty stepper + CTA */}
            <div>
              <p className="text-[13px] font-medium text-[var(--tn-fg-1)] mb-3">Số lượng</p>
              <div className="flex items-center border border-[var(--tn-border-strong)] w-fit mb-4">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[18px]
                             hover:bg-[var(--tn-bg-elevated)] transition-colors"
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <span className="w-10 text-center text-[14px] font-medium">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-10 h-10 flex items-center justify-center text-[18px]
                             hover:bg-[var(--tn-bg-elevated)] transition-colors"
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>

              {/* Primary CTA */}
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                className={cn('mb-3 transition-all', addedMsg && '!bg-[var(--tn-success)]')}
              >
                {addedMsg
                  ? '✓ Đã thêm vào giỏ hàng'
                  : `Thêm vào giỏ · ${formatVND(product.price * qty)}`}
              </Button>

              {/* Secondary CTA */}
              <Button variant="outline" size="lg" fullWidth>
                Mua ngay với 1 chạm
              </Button>
            </div>

            {/* Voucher row */}
            <div className="flex items-center justify-between p-4 border border-dashed border-[var(--tn-primary)]/50">
              <div>
                <p className="text-[13px] font-medium text-[var(--tn-fg-1)] mb-0.5">
                  🏷 Mã: NEWCUSTOMER20
                </p>
                <p className="text-[12px] text-[var(--tn-fg-3)]">
                  Giảm 20% cho khách hàng mới · Đơn tối thiểu 500.000đ
                </p>
              </div>
              <button
                onClick={() => setSavedVoucher((v) => !v)}
                className={cn(
                  'px-3 py-1.5 text-[11px] font-medium rounded-button border transition-all duration-fast uppercase tracking-[0.08em]',
                  savedVoucher
                    ? 'bg-[var(--tn-primary)] text-white border-[var(--tn-primary)]'
                    : 'border-[var(--tn-primary)] text-[var(--tn-primary)]'
                )}
              >
                {savedVoucher ? '✓ Đã lưu' : 'Lưu mã'}
              </button>
            </div>

            {/* Trust row */}
            <div className="space-y-2.5 text-[13px] text-[var(--tn-fg-3)]">
              {[
                { icon: '🚚', text: 'Miễn phí vận chuyển đơn từ 1.500.000đ' },
                { icon: '↩', text: 'Đổi trả trong 14 ngày' },
                { icon: '✓', text: 'Còn hàng tại showroom & online' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <span className="text-[14px] w-5 flex-shrink-0" aria-hidden>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TABS: Chi tiết / Chất liệu / Size / Đánh giá ─────────────── */}
        <div className="mb-16 md:mb-20">
          {/* Tab headers */}
          <div className="flex border-b border-[var(--tn-border)] mb-10 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-6 py-4 text-[13px] font-medium uppercase tracking-[0.1em] flex-shrink-0',
                  'border-b-[2px] -mb-px transition-colors duration-fast',
                  activeTab === tab
                    ? 'border-[var(--tn-fg-1)] text-[var(--tn-fg-1)]'
                    : 'border-transparent text-[var(--tn-fg-3)] hover:text-[var(--tn-fg-1)]'
                )}
              >
                {tab}
                {tab === 'Đánh giá' && reviews.length > 0 && (
                  <span className="ml-1 text-[10px] text-[var(--tn-fg-3)]">({reviews.length})</span>
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'Chi tiết' && (
            <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16">
              <div>
                <h2 className="font-display italic text-[28px] text-[var(--tn-fg-1)] mb-4">
                  Câu chuyện thiết kế
                </h2>
                <p className="text-[16px] text-[var(--tn-fg-2)] leading-relaxed mb-4">
                  {product.description}
                </p>
                <p className="text-[16px] text-[var(--tn-fg-2)] leading-relaxed">
                  Mỗi đường may được thực hiện thủ công bởi những nghệ nhân lành nghề tại xưởng Hà Nội,
                  đảm bảo sự hoàn hảo trong từng chi tiết nhỏ nhất. Thiên Nga tin rằng chất lượng
                  thực sự không cần phải thỏa hiệp.
                </p>

                {/* Attributes */}
                <dl className="mt-8">
                  {[
                    { label: 'Chất liệu',        value: product.material },
                    { label: 'Xuất xứ',           value: product.origin },
                    { label: 'Lót',               value: product.lining ?? 'Không lót' },
                    { label: 'Phù hợp',           value: product.fit ?? 'Form dáng chuẩn' },
                    { label: 'Chiều cao mẫu',     value: product.modelHeight ?? '167cm, size M' },
                    { label: 'Mã sản phẩm',       value: product.sku },
                  ].map((attr) => (
                    <AttrRow key={attr.label} label={attr.label} value={attr.value} />
                  ))}
                </dl>
              </div>

              <div className="relative aspect-[3/4] bg-[var(--tn-accent-soft)] overflow-hidden">
                <Image
                  src={allImages[1] ?? allImages[0]}
                  alt={`${product.title} — detail`}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {activeTab === 'Chất liệu' && (
            <div className="max-w-2xl">
              <h2 className="font-display italic text-[28px] text-[var(--tn-fg-1)] mb-6">
                Chất liệu & Bảo quản
              </h2>
              <p className="text-[16px] text-[var(--tn-fg-2)] leading-relaxed mb-6">
                {product.material} — được chọn lọc kỹ lưỡng từ những nhà cung cấp uy tín.
                Chất liệu mềm mịn, thoáng mát, không gây kích ứng da.
              </p>
              <div className="space-y-3">
                {[
                  'Giặt tay hoặc máy giặt chế độ nhẹ, nước lạnh',
                  'Không dùng chất tẩy mạnh',
                  'Phơi trong bóng râm, tránh ánh nắng trực tiếp',
                  'Là ủi mặt trái ở nhiệt độ thấp',
                  'Bảo quản trên mắc áo, tránh gấp lâu ngày',
                ].map((tip) => (
                  <div key={tip} className="flex gap-3 text-[14px] text-[var(--tn-fg-2)]">
                    <span className="text-[var(--tn-success)] flex-shrink-0 mt-0.5">✓</span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Size' && (
            <div className="max-w-2xl">
              <h2 className="font-display italic text-[28px] text-[var(--tn-fg-1)] mb-6">
                Bảng size Thiên Nga
              </h2>
              <p className="text-[14px] text-[var(--tn-fg-3)] mb-6">
                Đo cơ thể tại vị trí lớn nhất của ngực, eo, hông (đơn vị: cm).
              </p>
              <table className="w-full text-[13px] border-collapse">
                <thead>
                  <tr className="bg-[var(--tn-bg-elevated)]">
                    {['Size', 'Ngực', 'Eo', 'Hông', 'Chiều cao'].map((h) => (
                      <th key={h} className="py-3 px-4 text-left font-medium text-[var(--tn-fg-1)] border border-[var(--tn-border)]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['XS', '80', '62', '86', '155–162'],
                    ['S',  '84', '66', '90', '158–165'],
                    ['M',  '88', '70', '94', '162–168'],
                    ['L',  '92', '74', '98', '165–172'],
                    ['XL', '96', '78', '102', '168–175'],
                  ].map(([size, ...vals]) => (
                    <tr key={size} className="hover:bg-[var(--tn-bg-elevated)]">
                      <td className="py-3 px-4 font-semibold text-[var(--tn-fg-1)] border border-[var(--tn-border)]">{size}</td>
                      {vals.map((v, i) => (
                        <td key={i} className="py-3 px-4 text-[var(--tn-fg-2)] border border-[var(--tn-border)]">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[12px] text-[var(--tn-fg-3)] mt-4">
                * Mẫu trong ảnh cao 167cm, mặc size M.
              </p>
            </div>
          )}

          {activeTab === 'Đánh giá' && (
            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-16">
              {/* Summary */}
              <div>
                <div className="text-center mb-6 pb-6 border-b border-[var(--tn-border)]">
                  <div className="font-display italic text-[64px] text-[var(--tn-fg-1)] leading-none mb-2">
                    {avgRating.toFixed(1)}
                  </div>
                  <StarRating rating={avgRating} size="md" />
                  <p className="text-[13px] text-[var(--tn-fg-3)] mt-2">
                    {reviews.length || product.reviews} đánh giá
                  </p>
                </div>

                {/* Breakdown bars */}
                <div className="space-y-3">
                  {ratingCounts.map(({ star, count }) => (
                    <RatingBar
                      key={star}
                      star={star}
                      count={count}
                      total={reviews.length}
                    />
                  ))}
                </div>
              </div>

              {/* Review cards */}
              <div className="space-y-6">
                {reviews.length > 0 ? reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-[var(--tn-border)] last:border-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[14px] font-semibold text-[var(--tn-fg-1)]">
                            {review.author}
                          </span>
                          {review.verified && (
                            <Badge variant="success" className="!text-[9px] !py-[3px] !px-[6px]">
                              Đã mua
                            </Badge>
                          )}
                        </div>
                        <p className="text-[12px] text-[var(--tn-fg-3)]">
                          Size {review.size} · {review.color}
                        </p>
                      </div>
                      <span className="text-[12px] text-[var(--tn-fg-3)] flex-shrink-0">
                        {new Date(review.date).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                    <h4 className="text-[14px] font-medium text-[var(--tn-fg-1)] mt-2 mb-1">
                      {review.title}
                    </h4>
                    <p className="text-[14px] text-[var(--tn-fg-2)] leading-relaxed">
                      {review.content}
                    </p>
                    <button className="text-[12px] text-[var(--tn-fg-3)] hover:text-[var(--tn-fg-1)] mt-3 transition-colors">
                      Hữu ích ({review.helpful})
                    </button>
                  </div>
                )) : (
                  <p className="text-[14px] text-[var(--tn-fg-3)]">Chưa có đánh giá nào.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── Related products ────────────────────────────────────────────── */}
        <section>
          <p className="text-eyebrow text-[var(--tn-fg-2)] mb-2">GỢI Ý CHO BẠN</p>
          <h2 className="font-display italic text-[40px] text-[var(--tn-fg-1)] mb-10">
            Có thể bạn cũng thích
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>

      {/* ── Mobile sticky CTA bar ───────────────────────────────────────── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30
                      bg-[var(--tn-bg-surface)] border-t border-[var(--tn-border)]
                      p-3 flex items-center gap-2 shadow-sticky-mobile">
        <button
          onClick={handleWishlist}
          aria-label={isWishlisted ? 'Bỏ yêu thích' : 'Yêu thích'}
          className="w-11 h-11 flex-shrink-0 flex items-center justify-center
                     border border-[var(--tn-border-strong)] rounded-button"
        >
          <svg
            className={cn('w-5 h-5', isWishlisted
              ? 'fill-[var(--tn-danger)] text-[var(--tn-danger)]'
              : 'fill-none stroke-[var(--tn-fg-1)]'
            )}
            viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <Button variant="outline" size="sm" className="flex-1 !py-3" onClick={() => {}}>
          Thêm vào giỏ
        </Button>
        <Button
          variant="primary"
          size="sm"
          className="flex-1 !py-3"
          onClick={handleAddToCart}
        >
          Mua ngay
        </Button>
      </div>
    </div>
  );
}
