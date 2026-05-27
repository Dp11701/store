'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useCartStore } from '@/store/cart';
import { formatVND } from '@/lib/utils';
import type { CartItem } from '@/types';

// ── Free-shipping progress ───────────────────────────────────────────────────
const FREE_SHIP_THRESHOLD = 1_500_000;

function FreeShippingBar({ total }: Readonly<{ total: number }>) {
  const pct     = Math.min((total / FREE_SHIP_THRESHOLD) * 100, 100);
  const reached = total >= FREE_SHIP_THRESHOLD;
  const remain  = FREE_SHIP_THRESHOLD - total;

  return (
    <div className="bg-[var(--tn-bg-elevated)] border border-[var(--tn-border)] p-4 mb-6 rounded-button">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[16px]">🚚</span>
        <p className="text-[13px] text-[var(--tn-fg-2)]">
          {reached
            ? '✓ Bạn đã đủ điều kiện miễn phí vận chuyển!'
            : `Mua thêm ${formatVND(remain)} để được miễn phí vận chuyển`}
        </p>
      </div>
      <div className="h-[3px] bg-[var(--tn-border)] rounded-pill overflow-hidden">
        <div
          className="h-full bg-[var(--tn-success)] rounded-pill transition-all duration-normal"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Step indicator ───────────────────────────────────────────────────────────
function StepIndicator({ current }: Readonly<{ current: 0 | 1 | 2 }>) {
  const steps = ['Giỏ hàng', 'Thông tin', 'Thanh toán'] as const;
  return (
    <div className="flex items-center gap-0 mb-8">
      {steps.map((label, i) => {
        const active    = i === current;
        const completed = i < current;
        return (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center gap-1.5">
              <div className={[
                'w-7 h-7 rounded-circle flex items-center justify-center text-[12px] font-medium',
                active || completed
                  ? 'bg-[var(--tn-fg-1)] text-white'
                  : 'border border-[var(--tn-border-strong)] text-[var(--tn-fg-3)]',
              ].join(' ')}>
                {completed ? '✓' : i + 1}
              </div>
              <span className={[
                'text-[11px] tracking-[0.06em]',
                active ? 'text-[var(--tn-fg-1)] font-medium' : 'text-[var(--tn-fg-3)]',
              ].join(' ')}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={[
                'flex-1 h-px mx-2 mb-4',
                i < current ? 'bg-[var(--tn-fg-1)]' : 'bg-[var(--tn-border-strong)]',
              ].join(' ')} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ── Cart row ─────────────────────────────────────────────────────────────────
function CartRow({ item }: Readonly<{ item: CartItem }>) {
  const { removeItem, updateQuantity } = useCartStore();

  return (
    <tr className="border-b border-[var(--tn-border)] hover:bg-[var(--tn-bg-elevated)] transition-colors">
      {/* Product */}
      <td className="p-4">
        <div className="flex gap-4">
          {/* Thumbnail */}
          <Link
            href={`/san-pham/${item.product.id}`}
            className="relative w-[120px] h-[160px] flex-shrink-0 bg-[var(--tn-accent-soft)] overflow-hidden"
          >
            <Image
              src={item.product.image}
              alt={item.product.title}
              fill
              className="object-cover hover:scale-[1.02] transition-transform duration-slow"
              sizes="120px"
            />
          </Link>

          {/* Info */}
          <div className="flex flex-col justify-center gap-1 min-w-0">
            <p className="text-eyebrow text-[var(--tn-fg-2)] mb-1">
              {item.product.collection}
            </p>
            <Link
              href={`/san-pham/${item.product.id}`}
              className="font-display italic text-[18px] text-[var(--tn-fg-1)]
                         hover:text-[var(--tn-primary)] transition-colors leading-snug"
            >
              {item.product.title}
            </Link>
            <p className="text-[13px] text-[var(--tn-fg-3)] mt-1">
              {item.color} · Size {item.size}
            </p>
            <div className="flex gap-4 mt-3">
              <button
                onClick={() => removeItem(item.id)}
                className="text-[12px] text-[var(--tn-fg-3)] hover:text-[var(--tn-danger)]
                           transition-colors underline underline-offset-2"
              >
                Xóa
              </button>
              <Link
                href={`/san-pham/${item.product.id}`}
                className="text-[12px] text-[var(--tn-fg-3)] hover:text-[var(--tn-fg-1)]
                           transition-colors underline underline-offset-2"
              >
                Yêu thích
              </Link>
            </div>
          </div>
        </div>
      </td>

      {/* Quantity stepper */}
      <td className="p-4 text-center align-middle">
        <div className="inline-flex items-center border border-[var(--tn-border-strong)]
                        rounded-button overflow-hidden">
          <button
            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
            className="w-9 h-10 flex items-center justify-center
                       hover:bg-[var(--tn-bg-elevated)] transition-colors
                       text-[var(--tn-fg-1)] text-[18px] leading-none"
            aria-label="Giảm số lượng"
          >
            −
          </button>
          <span className="w-8 text-center text-[14px] font-medium text-[var(--tn-fg-1)]">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-9 h-10 flex items-center justify-center
                       hover:bg-[var(--tn-bg-elevated)] transition-colors
                       text-[var(--tn-fg-1)] text-[18px] leading-none"
            aria-label="Tăng số lượng"
          >
            +
          </button>
        </div>
      </td>

      {/* Line total */}
      <td className="p-4 text-right align-middle">
        <span className="text-[14px] font-semibold text-[var(--tn-fg-1)]">
          {formatVND(item.product.price * item.quantity)}
        </span>
        {item.product.originalPrice && (
          <p className="text-[12px] text-[var(--tn-fg-3)] line-through mt-0.5">
            {formatVND(item.product.originalPrice * item.quantity)}
          </p>
        )}
      </td>

      {/* Remove */}
      <td className="p-4 align-middle">
        <button
          onClick={() => removeItem(item.id)}
          className="w-8 h-8 flex items-center justify-center rounded-circle
                     hover:bg-[var(--tn-bg-elevated)] transition-colors text-[var(--tn-fg-3)]
                     hover:text-[var(--tn-danger)]"
          aria-label={`Xóa ${item.product.title}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </td>
    </tr>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function CartPage() {
  const cart                       = useCartStore();
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);

  const subtotal = cart.getTotalPrice();
  const shipping = subtotal >= FREE_SHIP_THRESHOLD ? 0 : 30_000;
  const total    = subtotal + shipping;

  function applyVoucher() {
    if (voucherCode.trim()) {
      setAppliedVoucher(voucherCode.trim().toUpperCase());
      setVoucherCode('');
    }
  }

  // ── Empty state ──
  if (cart.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-eyebrow text-[var(--tn-fg-3)] mb-4">GIỎ HÀNG</p>
        <h1 className="font-display italic text-[40px] text-[var(--tn-fg-1)] mb-4">
          Giỏ hàng trống
        </h1>
        <p className="text-[16px] text-[var(--tn-fg-2)] mb-10">
          Vẫn còn chỗ cho một chiếc đầm mới ♡
        </p>
        <Link href="/">
          <Button variant="primary" size="lg">Tiếp tục mua sắm</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[var(--tn-bg-page)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10 md:py-14">

        {/* Hero strip */}
        <div className="mb-8">
          <p className="text-eyebrow text-[var(--tn-fg-2)] mb-2">Bước 1 / 3</p>
          <h1 className="font-display italic text-[40px] text-[var(--tn-fg-1)] leading-tight mb-1">
            Giỏ hàng của bạn
          </h1>
          <p className="text-[14px] text-[var(--tn-fg-3)]">
            {cart.getTotalItems()} sản phẩm · Vẫn còn chỗ cho một chiếc đầm nữa ♡
          </p>
        </div>

        <StepIndicator current={0} />
        <FreeShippingBar total={subtotal} />

        {/* Layout: items + sticky summary */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_420px] gap-8 items-start">

          {/* ── Items table ─────────────────────────── */}
          <div>
            <div className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)]">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[var(--tn-border)]">
                    <th className="p-4 text-[11px] uppercase tracking-[0.14em] text-[var(--tn-fg-3)] font-medium">
                      Sản phẩm
                    </th>
                    <th className="p-4 text-[11px] uppercase tracking-[0.14em] text-[var(--tn-fg-3)] font-medium text-center">
                      Số lượng
                    </th>
                    <th className="p-4 text-[11px] uppercase tracking-[0.14em] text-[var(--tn-fg-3)] font-medium text-right">
                      Thành tiền
                    </th>
                    <th className="p-4 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => (
                    <CartRow key={item.id} item={item} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Gift wrap upsell */}
            <div className="mt-4 border border-[var(--tn-border)] bg-[var(--tn-bg-surface)] p-4
                            flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-[var(--tn-fg-1)] mb-0.5">
                  🎁 Gói quà sang trọng
                </p>
                <p className="text-[12px] text-[var(--tn-fg-3)]">
                  Hộp cứng + giấy lụa + thiệp tay — 35.000đ
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-10 h-5 bg-[var(--tn-border)] rounded-pill peer
                                peer-checked:bg-[var(--tn-primary)] transition-colors duration-fast" />
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-circle shadow
                                peer-checked:translate-x-5 transition-transform duration-fast" />
              </label>
            </div>

            <div className="mt-4">
              <Link
                href="/"
                className="text-[13px] text-[var(--tn-fg-2)] hover:text-[var(--tn-fg-1)]
                           transition-colors flex items-center gap-1"
              >
                ← Tiếp tục mua sắm
              </Link>
            </div>
          </div>

          {/* ── Sticky Summary ──────────────────────── */}
          <div className="md:sticky md:top-24">
            <div className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="text-[16px] font-semibold text-[var(--tn-fg-1)] mb-6">
                Tóm tắt đơn hàng
              </h2>

              {/* Voucher input */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Mã giảm giá"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && applyVoucher()}
                    className="text-[13px]"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={applyVoucher}
                    className="whitespace-nowrap"
                  >
                    Áp dụng
                  </Button>
                </div>
                {appliedVoucher && (
                  <div className="mt-2 flex items-center gap-2 px-[10px] py-[5px]
                                  border border-dashed border-[var(--tn-primary)]
                                  text-[var(--tn-primary)] text-[11px] font-medium
                                  w-fit rounded-button">
                    <span>🏷</span>
                    <span>{appliedVoucher}</span>
                    <button
                      onClick={() => setAppliedVoucher(null)}
                      className="ml-1 opacity-60 hover:opacity-100"
                      aria-label="Bỏ mã"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-3 pb-6 border-b border-[var(--tn-border)]">
                <div className="flex justify-between text-[14px]">
                  <span className="text-[var(--tn-fg-2)]">Tạm tính</span>
                  <span className="text-[var(--tn-fg-1)]">{formatVND(subtotal)}</span>
                </div>
                {appliedVoucher && (
                  <div className="flex justify-between text-[14px]">
                    <span className="text-[var(--tn-success)]">Voucher {appliedVoucher}</span>
                    <span className="text-[var(--tn-success)]">-???đ</span>
                  </div>
                )}
                <div className="flex justify-between text-[14px]">
                  <span className="text-[var(--tn-fg-2)]">Vận chuyển</span>
                  <span className={shipping === 0 ? 'text-[var(--tn-success)]' : 'text-[var(--tn-fg-1)]'}>
                    {shipping === 0 ? 'Miễn phí' : formatVND(shipping)}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-baseline pt-6 mb-6">
                <span className="text-[15px] font-medium text-[var(--tn-fg-1)]">Tổng cộng</span>
                <span className="font-display italic text-[28px] text-[var(--tn-primary)]">
                  {formatVND(total)}
                </span>
              </div>

              <Link href="/thanh-toan">
                <Button variant="primary" size="lg" fullWidth>
                  Tiến hành thanh toán →
                </Button>
              </Link>

              <p className="text-[11px] text-[var(--tn-fg-3)] text-center mt-4 flex items-center justify-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Thanh toán bảo mật · VISA · MOMO · ZALOPAY
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
