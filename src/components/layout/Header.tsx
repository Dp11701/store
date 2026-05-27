'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { useAuthStore } from '@/store/auth';

// ── Icons ────────────────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function HamburgerIcon({ open }: Readonly<{ open: boolean }>) {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}

// ── Shared icon button style ─────────────────────────────────────────────────
const iconBtn =
  'relative p-2 rounded-circle hover:bg-[var(--tn-bg-elevated)] transition-colors duration-fast text-[var(--tn-fg-1)]';

// ── Nav links ────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { href: '/danh-muc/dam-cong-so', label: 'Đầm' },
  { href: '/danh-muc/ao-cong-so',  label: 'Áo' },
  { href: '/danh-muc/vest',        label: 'Vest' },
  { href: '/danh-muc/phu-kien',    label: 'Phụ kiện' },
  { href: '#',                     label: 'Lookbook' },
] as const;

// ── Component ────────────────────────────────────────────────────────────────

const Header: React.FC = () => {
  const cartCount    = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.getTotalItems());
  const user         = useAuthStore((s) => s.user);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--tn-bg-surface)]">
      {/* ── Announcement Bar ─────────────────────────────────── */}
      <div className="bg-[var(--tn-fg-1)] text-white text-center py-2 px-4
                      text-[11px] font-medium tracking-[0.14em] uppercase">
        Miễn phí vận chuyển toàn quốc cho đơn hàng từ 1.500.000đ · Đổi trả 14 ngày
      </div>

      {/* ── Main Bar (desktop) ───────────────────────────────── */}
      <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center
                      px-12 py-5 border-b border-[var(--tn-border)]">
        {/* Left — primary nav */}
        <nav className="flex items-center gap-7">
          {NAV_LINKS.slice(0, 4).map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="text-[13px] text-[var(--tn-fg-1)] hover:text-[var(--tn-primary)]
                         transition-colors duration-fast tracking-[0.02em]"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Center — Brand wordmark */}
        <Link href="/" className="px-8">
          <span className="font-brand text-[28px] tracking-[0.18em] text-[var(--tn-fg-1)]
                           select-none">
            THIÊN NGA
          </span>
        </Link>

        {/* Right — secondary nav + action icons */}
        <div className="flex items-center justify-end gap-1">
          <Link
            href="#"
            className="text-[13px] text-[var(--tn-fg-1)] hover:text-[var(--tn-primary)]
                       transition-colors duration-fast tracking-[0.02em] mr-6"
          >
            Lookbook
          </Link>

          {/* Search */}
          <Link href="/tim-kiem" className={iconBtn} aria-label="Tìm kiếm">
            <SearchIcon />
          </Link>

          {/* Wishlist */}
          <Link href="/yeu-thich" className={iconBtn} aria-label="Danh sách yêu thích">
            <HeartIcon />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px]
                               bg-[var(--tn-danger)] text-white text-[10px] font-bold
                               rounded-circle flex items-center justify-center px-[3px]">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/gio-hang" className={iconBtn} aria-label="Giỏ hàng">
            <BagIcon />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px]
                               bg-[var(--tn-primary)] text-white text-[10px] font-bold
                               rounded-circle flex items-center justify-center px-[3px]">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            href={user ? '/tai-khoan' : '/dang-nhap'}
            className={iconBtn}
            aria-label={user ? 'Tài khoản' : 'Đăng nhập'}
          >
            <UserIcon />
          </Link>
        </div>
      </div>

      {/* ── Mobile Bar ───────────────────────────────────────── */}
      <div className="md:hidden flex items-center justify-between
                      px-4 h-12 border-b border-[var(--tn-border)]">
        {/* Left — hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className={iconBtn}
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={menuOpen}
        >
          <HamburgerIcon open={menuOpen} />
        </button>

        {/* Center — wordmark */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-brand text-[22px] tracking-[0.18em] text-[var(--tn-fg-1)]">
            THIÊN NGA
          </span>
        </Link>

        {/* Right — search + cart */}
        <div className="flex items-center gap-1">
          <Link href="/tim-kiem" className={iconBtn} aria-label="Tìm kiếm">
            <SearchIcon />
          </Link>
          <Link href="/gio-hang" className={iconBtn} aria-label="Giỏ hàng">
            <BagIcon />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px]
                               bg-[var(--tn-primary)] text-white text-[10px] font-bold
                               rounded-circle flex items-center justify-center px-[3px]">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* ── Mobile Menu Drawer ───────────────────────────────── */}
      {menuOpen && (
        <nav
          className="md:hidden bg-[var(--tn-bg-surface)] border-b border-[var(--tn-border)]
                     px-4 py-6 flex flex-col gap-4"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-[15px] font-medium text-[var(--tn-fg-1)]
                         hover:text-[var(--tn-primary)] transition-colors py-1
                         border-b border-[var(--tn-border)] last:border-0"
            >
              {label}
            </Link>
          ))}
          <Link
            href={user ? '/tai-khoan' : '/dang-nhap'}
            onClick={() => setMenuOpen(false)}
            className="text-[15px] font-medium text-[var(--tn-primary)] pt-2"
          >
            {user ? `Tài khoản — ${user.name}` : 'Đăng nhập'}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
