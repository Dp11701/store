'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useCartStore } from '@/store/cart';
import { formatVND, cn } from '@/lib/utils';

// ── Constants ─────────────────────────────────────────────────────────────────
const FREE_SHIP_THRESHOLD = 1_500_000;
const SHIP_FEE            = 30_000;
const VAT_RATE            = 0.1;

const SHIPPING_OPTIONS = [
  { id: 'express',  label: 'Giao nhanh',      sub: '1–2 ngày làm việc',  price: 30_000  },
  { id: 'standard', label: 'Giao tiêu chuẩn', sub: '3–5 ngày làm việc',  price: 0       },
  { id: 'pickup',   label: 'Nhận tại showroom',sub: 'Hà Nội · Miễn phí', price: 0       },
] as const;
type ShippingId = (typeof SHIPPING_OPTIONS)[number]['id'];

const PAYMENT_OPTIONS = [
  { id: 'card',     label: 'Thẻ tín dụng / ghi nợ' },
  { id: 'momo',     label: 'Ví MoMo' },
  { id: 'zalopay',  label: 'ZaloPay' },
  { id: 'transfer', label: 'Chuyển khoản ngân hàng' },
  { id: 'cod',      label: 'Thanh toán khi nhận hàng (COD)' },
] as const;
type PaymentId = (typeof PAYMENT_OPTIONS)[number]['id'];

// ── Step indicator ─────────────────────────────────────────────────────────────
function StepIndicator({ current }: Readonly<{ current: 1 | 2 | 3 }>) {
  const steps = ['Giỏ hàng', 'Thông tin', 'Xác nhận'];
  return (
    <div className="flex items-center gap-0 mb-10">
      {steps.map((label, i) => {
        const idx = i + 1;
        const done = idx < current;
        const active = idx === current;
        return (
          <React.Fragment key={label}>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold font-body transition-colors',
                  done   && 'bg-[var(--tn-success)] text-white',
                  active && 'bg-[var(--tn-fg-1)] text-white',
                  !done && !active && 'border border-[var(--tn-border-strong)] text-[var(--tn-fg-3)]'
                )}
              >
                {done ? (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : idx}
              </span>
              <span className={cn(
                'text-[12px] font-body hidden sm:block',
                active ? 'font-medium text-[var(--tn-fg-1)]' : 'text-[var(--tn-fg-3)]'
              )}>
                {done
                  ? <Link href={idx === 1 ? '/gio-hang' : '#'} className="hover:text-[var(--tn-fg-1)]">{label}</Link>
                  : label
                }
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn(
                'flex-1 h-px mx-3 transition-colors',
                done ? 'bg-[var(--tn-success)]' : 'bg-[var(--tn-border)]'
              )} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const router  = useRouter();
  const cart    = useCartStore();
  const items   = cart.items;

  const [shippingMethod, setShippingMethod] = useState<ShippingId>('express');
  const [paymentMethod,  setPaymentMethod]  = useState<PaymentId>('card');
  const [placing, setPlacing]               = useState(false);
  const [done,    setDone]                  = useState(false);

  // Form state
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    province: '', district: '', ward: '', address: '',
    note: '',
  });

  const selectedShipping = SHIPPING_OPTIONS.find((o) => o.id === shippingMethod)!;

  // Derived totals
  const subtotal     = cart.getTotalPrice();
  const isFreeShip   = subtotal >= FREE_SHIP_THRESHOLD;
  const isPickup     = shippingMethod === 'pickup';
  const shippingCost = isPickup || isFreeShip ? 0 : (selectedShipping.price || SHIP_FEE);
  const taxAmount    = Math.round(subtotal * VAT_RATE);
  const total        = subtotal + shippingCost + taxAmount;

  // Empty cart guard
  if (!done && items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20">
        <svg className="w-12 h-12 text-[var(--tn-fg-3)] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
        </svg>
        <h2 className="font-display italic text-[28px] text-[var(--tn-fg-1)] mb-3">Giỏ hàng trống</h2>
        <p className="text-[14px] text-[var(--tn-fg-2)] mb-8">
          Hãy thêm sản phẩm trước khi thanh toán.
        </p>
        <Button variant="primary" size="md" onClick={() => router.push('/')}>
          Tiếp tục mua sắm
        </Button>
      </div>
    );
  }

  // ── Order placed state ──
  if (done) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20">
        <div className="w-16 h-16 rounded-full bg-[var(--tn-success)] flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-display italic text-[36px] text-[var(--tn-fg-1)] mb-3">Đặt hàng thành công!</h2>
        <p className="text-[14px] text-[var(--tn-fg-2)] mb-2 max-w-sm text-center">
          Cảm ơn bạn đã tin tưởng Thiên Nga Store. Chúng tôi sẽ gửi email xác nhận trong vài phút.
        </p>
        <p className="text-[12px] text-[var(--tn-fg-3)] mb-10">Mã đơn: TNG-{Date.now().toString().slice(-6)}</p>
        <div className="flex gap-3">
          <Button variant="outline" size="md" onClick={() => router.push('/tai-khoan')}>
            Theo dõi đơn hàng
          </Button>
          <Button variant="primary" size="md" onClick={() => router.push('/')}>
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>
    );
  }

  function handlePlaceOrder(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setPlacing(true);
    // Simulate API call
    setTimeout(() => {
      cart.clearCart();
      setPlacing(false);
      setDone(true);
    }, 1_200);
  }

  function handleInput(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 pb-24 md:pb-12">

      {/* Step indicator */}
      <StepIndicator current={2} />

      <h1 className="font-display italic text-[36px] md:text-[44px] text-[var(--tn-fg-1)] leading-tight mb-8">
        Thông tin đặt hàng
      </h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ── Left: Form ── */}
          <div className="md:col-span-2 space-y-6">

            {/* Contact */}
            <section className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--tn-fg-2)] mb-5">
                Thông tin liên hệ
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Họ và tên"
                  value={form.name}
                  onChange={handleInput('name')}
                  placeholder="Nguyễn Thị Lan"
                  required
                  autoComplete="name"
                />
                <Input
                  label="Số điện thoại"
                  type="tel"
                  value={form.phone}
                  onChange={handleInput('phone')}
                  placeholder="0912 345 678"
                  required
                  autoComplete="tel"
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={handleInput('email')}
                    placeholder="lan@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
            </section>

            {/* Shipping address */}
            <section className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--tn-fg-2)] mb-5">
                Địa chỉ giao hàng
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                {[
                  { key: 'province', placeholder: 'Chọn Tỉnh / Thành phố' },
                  { key: 'district', placeholder: 'Chọn Quận / Huyện' },
                  { key: 'ward',     placeholder: 'Chọn Phường / Xã' },
                ].map(({ key, placeholder }) => (
                  <div key={key}>
                    <label className="block text-[13px] font-medium text-[var(--tn-fg-1)] mb-2 font-body">
                      {placeholder.replace('Chọn ', '')}
                    </label>
                    <select
                      value={form[key as keyof typeof form]}
                      onChange={handleInput(key as keyof typeof form)}
                      required={key === 'province'}
                      className="w-full font-body text-[14px] text-[var(--tn-fg-1)]
                                 px-[14px] py-[13px] bg-[var(--tn-bg-surface)]
                                 border border-[var(--tn-border-strong)] rounded-button
                                 outline-none focus:border-[var(--tn-fg-1)] transition-colors
                                 cursor-pointer"
                    >
                      <option value="">{placeholder}</option>
                      {key === 'province' && (
                        <>
                          <option>Hà Nội</option>
                          <option>TP. Hồ Chí Minh</option>
                          <option>Đà Nẵng</option>
                          <option>Hải Phòng</option>
                        </>
                      )}
                    </select>
                  </div>
                ))}
              </div>
              <Input
                label="Địa chỉ cụ thể"
                value={form.address}
                onChange={handleInput('address')}
                placeholder="Số nhà, tên đường, toà nhà…"
                required
                autoComplete="street-address"
              />
              <div className="mt-4">
                <label
                  htmlFor="order-note"
                  className="block text-[13px] font-medium text-[var(--tn-fg-1)] mb-2 font-body"
                >
                  Ghi chú đơn hàng (tuỳ chọn)
                </label>
                <textarea
                  id="order-note"
                  value={form.note}
                  onChange={handleInput('note')}
                  placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao…"
                  rows={2}
                  className="w-full font-body text-[14px] text-[var(--tn-fg-1)]
                             px-[14px] py-[13px] bg-[var(--tn-bg-surface)]
                             border border-[var(--tn-border-strong)] rounded-button
                             placeholder:text-[var(--tn-fg-3)]
                             outline-none focus:border-[var(--tn-fg-1)] transition-colors resize-none"
                />
              </div>
            </section>

            {/* Shipping method */}
            <section className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--tn-fg-2)] mb-5">
                Phương thức vận chuyển
              </h2>
              <div className="space-y-3">
                {SHIPPING_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={cn(
                      'flex items-center justify-between p-4 border cursor-pointer transition-colors',
                      shippingMethod === opt.id
                        ? 'border-[var(--tn-fg-1)] bg-[var(--tn-accent-soft)]'
                        : 'border-[var(--tn-border)] hover:border-[var(--tn-border-strong)]'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value={opt.id}
                        checked={shippingMethod === opt.id}
                        onChange={() => setShippingMethod(opt.id)}
                        className="accent-[var(--tn-fg-1)]"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-[var(--tn-fg-1)] font-body">{opt.label}</p>
                        <p className="text-[12px] text-[var(--tn-fg-3)] font-body">{opt.sub}</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-semibold text-[var(--tn-fg-1)] font-body">
                      {(opt.price === 0 || isFreeShip)
                        ? <span className="text-[var(--tn-success)]">Miễn phí</span>
                        : formatVND(opt.price)
                      }
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Payment method */}
            <section className="bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--tn-fg-2)] mb-5">
                Phương thức thanh toán
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={cn(
                      'flex items-center gap-3 p-3.5 border cursor-pointer transition-colors rounded-button',
                      paymentMethod === opt.id
                        ? 'border-[var(--tn-fg-1)] bg-[var(--tn-accent-soft)]'
                        : 'border-[var(--tn-border)] hover:border-[var(--tn-border-strong)]'
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={opt.id}
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="accent-[var(--tn-fg-1)]"
                    />
                    <span className="text-[13px] font-body text-[var(--tn-fg-1)]">{opt.label}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* ── Right: Order summary ── */}
          <div>
            <div className="sticky top-24 bg-[var(--tn-bg-surface)] border border-[var(--tn-border)] p-6">
              <h2 className="font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--tn-fg-2)] mb-5">
                Đơn hàng ({items.length} sản phẩm)
              </h2>

              {/* Items */}
              <div className="space-y-4 mb-6 pb-6 border-b border-[var(--tn-border)]">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-14 h-18 flex-shrink-0 bg-[var(--tn-accent-soft)] overflow-hidden">
                      <Image
                        src={item.product.image}
                        alt={item.product.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                      {/* Qty badge */}
                      <span
                        className="absolute -top-1.5 -right-1.5
                                   w-5 h-5 rounded-full bg-[var(--tn-fg-1)] text-white
                                   text-[10px] font-medium flex items-center justify-center font-body"
                      >
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-[var(--tn-fg-1)] leading-snug font-body line-clamp-2">
                        {item.product.title}
                      </p>
                      <p className="text-[11px] text-[var(--tn-fg-3)] font-body mt-0.5">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <span className="text-[13px] font-semibold text-[var(--tn-fg-1)] font-body flex-shrink-0">
                      {formatVND(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-[var(--tn-border)]">
                <div className="flex justify-between text-[13px] font-body">
                  <span className="text-[var(--tn-fg-2)]">Tạm tính</span>
                  <span className="text-[var(--tn-fg-1)]">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[13px] font-body">
                  <span className="text-[var(--tn-fg-2)]">Vận chuyển</span>
                  {shippingCost === 0
                    ? <span className="text-[var(--tn-success)] font-medium">Miễn phí</span>
                    : <span className="text-[var(--tn-fg-1)]">{formatVND(shippingCost)}</span>
                  }
                </div>
                <div className="flex justify-between text-[13px] font-body">
                  <span className="text-[var(--tn-fg-2)]">Thuế VAT (10%)</span>
                  <span className="text-[var(--tn-fg-1)]">{formatVND(taxAmount)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-baseline mb-6">
                <span className="font-body text-[13px] font-semibold text-[var(--tn-fg-1)] uppercase tracking-[0.06em]">
                  Tổng cộng
                </span>
                <span className="font-display italic text-[24px] text-[var(--tn-fg-1)]">
                  {formatVND(total)}
                </span>
              </div>

              {/* CTA */}
              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                disabled={placing}
                className={placing ? 'opacity-70 cursor-wait' : ''}
              >
                {placing ? 'Đang xử lý…' : 'Đặt hàng ngay'}
              </Button>

              <p className="text-[11px] text-[var(--tn-fg-3)] mt-4 text-center leading-relaxed font-body">
                Bằng cách đặt hàng, bạn đồng ý với{' '}
                <Link href="/dieu-khoan" className="underline hover:text-[var(--tn-fg-1)]">
                  điều khoản dịch vụ
                </Link>{' '}
                và{' '}
                <Link href="/bao-mat" className="underline hover:text-[var(--tn-fg-1)]">
                  chính sách bảo mật
                </Link>{' '}
                của Thiên Nga Store.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
