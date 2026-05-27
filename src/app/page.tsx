'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import ProductCard from '@/components/common/ProductCard';
import { Countdown } from '@/components/ui/Countdown';
import { PRODUCTS, CATEGORIES } from '@/data/mock';

// Flash sale ends in ~8 hours from page load
const FLASH_SALE_END = new Date(Date.now() + 8 * 3_600_000);

const HERO_SLIDES = [
  {
    image: '/images/image.png',
    eyebrow: 'BỘ SƯU TẬP MÙA XUÂN 2024',
    title: 'Quý cô của những buổi sớm mai',
    subtitle: 'Thời trang công sở thanh lịch dành cho người phụ nữ hiện đại.',
  },
  {
    image: '/images/image.png',
    eyebrow: 'LOOKBOOK · TẬP 12',
    title: 'Tinh tế như những buổi chiều Paris',
    subtitle: 'Chế tác thủ công tại Hà Nội, tinh thần của Sài Gòn.',
  },
  {
    image: '/images/image.png',
    eyebrow: 'BỘ SƯU TẬP VÀ HÈ',
    title: 'Nhẹ nhàng như gió, sang trọng như lụa',
    subtitle: 'Khám phá bộ sưu tập lụa tơ tằm thu này.',
  },
  {
    image: '/images/image.png',
    eyebrow: 'MỚI VỀ · THÁNG 5',
    title: 'Vẻ đẹp bắt đầu từ sự lựa chọn',
    subtitle: 'Những thiết kế mới nhất dành riêng cho bạn.',
  },
] as const;

const NEW_IN_TABS = ['Tất cả', 'Áo', 'Đầm', 'Vest', 'Phụ kiện'] as const;
type NewInTab = (typeof NEW_IN_TABS)[number];

function filterByTab(tab: NewInTab) {
  if (tab === 'Tất cả') return PRODUCTS.filter((p) => p.isNew);
  const kw: Record<string, string> = { 'Áo': 'Áo', 'Đầm': 'Đầm', 'Vest': 'Vest', 'Phụ kiện': 'Phụ' };
  const keyword = kw[tab] ?? '';
  return PRODUCTS.filter((p) => p.isNew && p.title.includes(keyword));
}

export default function Homepage() {
  const [slide, setSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<NewInTab>('Tất cả');

  const newInProducts = useMemo(() => {
    const filtered = filterByTab(activeTab);
    return filtered.length > 0 ? filtered.slice(0, 4) : PRODUCTS.slice(0, 4);
  }, [activeTab]);

  const bestsellers = PRODUCTS.slice(0, 4);

  return (
    <div className="bg-[var(--tn-bg-page)]">

      {/* 1. Hero */}
      <section className="relative h-[480px] md:h-[720px] overflow-hidden bg-[var(--tn-fg-1)]">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.eyebrow}
            className={`absolute inset-0 transition-opacity duration-[600ms] ${
              i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* relative wrapper required by next/image fill — parent must be position:relative */}
            <div className="relative w-full h-full">
              <Image
                src={s.image}
                alt={s.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
          </div>
        ))}

        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 max-w-[700px]">
          <p className="text-eyebrow text-[var(--tn-accent)] mb-4 md:mb-6">
            {HERO_SLIDES[slide].eyebrow}
          </p>
          <h1 className="font-display italic text-[44px] md:text-[88px] text-white leading-[1.05] tracking-[-0.01em] mb-4 md:mb-6">
            {HERO_SLIDES[slide].title}
          </h1>
          <p className="text-[16px] md:text-[18px] text-white/80 mb-8 md:mb-10 max-w-[480px] leading-relaxed">
            {HERO_SLIDES[slide].subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/danh-muc/dam-cong-so">
              <Button variant="primary" size="lg">Khám phá ngay</Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="!text-white !border-white hover:!bg-white hover:!text-[var(--tn-fg-1)]"
            >
              Xem lookbook
            </Button>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.eyebrow}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-[3px] rounded-pill transition-all duration-300 ${
                i === slide ? 'w-8 bg-[var(--tn-accent)]' : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Flash Sale Strip */}
      <section className="bg-[var(--tn-fg-1)] text-white px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-[1440px] mx-auto">
          <div>
            <p className="text-eyebrow text-[var(--tn-accent)] mb-2 flex items-center gap-2">
              <span className="text-[14px]" aria-hidden>{'🔥'}</span>
              {'Flash Sale · Hôm nay'}
            </p>
            <p className="font-display italic text-[24px] text-white leading-snug">
              Giảm đến <strong className="not-italic font-semibold">40%</strong> · 36 thiết kế chọn lọc
            </p>
          </div>
          <div className="flex items-center gap-8 flex-wrap">
            <Countdown endDate={FLASH_SALE_END} />
            <Link href="/danh-muc/dam-cong-so">
              <Button
                variant="primary"
                size="md"
                className="!bg-[var(--tn-accent)] !text-[var(--tn-fg-1)] hover:!opacity-90"
              >
                Mua ngay
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Category Shortcuts */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-[1440px] mx-auto">
        <p className="text-eyebrow text-[var(--tn-fg-2)] mb-3">DANH MỤC</p>
        <h2 className="font-display italic text-[40px] text-[var(--tn-fg-1)] mb-10">
          Khám phá bộ sưu tập
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/danh-muc/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden bg-[var(--tn-accent-soft)]"
            >
              <Image
                src={cat.image ?? ''}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-slow group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-5">
                <h3 className="font-display italic text-[22px] text-white leading-tight text-center mb-1">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-white/70 uppercase tracking-[0.14em]">
                  {cat.count} thiết kế
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. New In */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-eyebrow text-[var(--tn-primary)] mb-2">MỚI VỀ</p>
            <h2 className="font-display italic text-[40px] text-[var(--tn-fg-1)]">Hàng mới</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {NEW_IN_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[13px] border rounded-button transition-colors duration-fast ${
                  activeTab === tab
                    ? 'bg-[var(--tn-fg-1)] text-white border-[var(--tn-fg-1)]'
                    : 'border-[var(--tn-border)] text-[var(--tn-fg-2)] hover:border-[var(--tn-fg-1)] hover:text-[var(--tn-fg-1)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newInProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link href="/danh-muc/dam-cong-so">
            <Button variant="outline" size="md">Xem tất cả hàng mới</Button>
          </Link>
        </div>
      </section>

      {/* 5. Editorial Split */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="text-eyebrow text-[var(--tn-primary)] mb-4">LOOKBOOK · TẬP 12</p>
            <h2 className="font-display italic text-[40px] text-[var(--tn-fg-1)] leading-tight mb-6">
              Sài Gòn lúc bình minh
            </h2>
            <p className="text-[18px] text-[var(--tn-fg-2)] leading-relaxed mb-8">
              Hành trình khám phá phong cách công sở hiện đại qua lời kể của các
              nữ chuyên viên tài năng từ thủ đô. Sang trọng — tinh tế — ấm áp.
            </p>
            <Button variant="primary" size="md">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Xem video
            </Button>
          </div>
          <div className="relative aspect-[3/4] bg-[var(--tn-accent-soft)] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop&q=80"
              alt="Lookbook Thiên Nga Tập 12"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Bestsellers */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-[1440px] mx-auto">
        <div className="mb-10">
          <p className="text-eyebrow text-[var(--tn-primary)] mb-2">BÁN CHẠY NHẤT</p>
          <h2 className="font-display italic text-[40px] text-[var(--tn-fg-1)]">
            Được yêu thích nhất
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 7. Press Quote — full bleed */}
      <section className="bg-[var(--tn-fg-1)] text-white px-8 md:px-16 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[var(--tn-accent)] text-4xl mb-8" aria-hidden>✦</div>
          <blockquote className="font-display italic text-[28px] md:text-[36px] text-white leading-[1.3] mb-8">
            "Thiên Nga đã định nghĩa lại trang phục công sở cho phụ nữ Việt Nam —
             với sự tinh tế của Paris và tinh thần của Sài Gòn."
          </blockquote>
          <p className="text-[13px] text-white/60 mb-10 uppercase tracking-[0.18em]">
            — ELLE Việt Nam
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-12 opacity-35 flex-wrap">
            {["ELLE", "VOGUE", "BAZAAR", "FORBES"].map((logo) => (
              <span key={logo} className="text-[12px] font-semibold tracking-[0.22em] uppercase">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Trust Badges */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { icon: '🚚', title: 'Giao hàng toàn quốc', desc: 'Miễn phí cho đơn từ 1.500.000đ' },
            { icon: '↩', title: 'Đổi trả 14 ngày', desc: 'Không hài lòng? Hoàn toàn miễn phí' },
            { icon: '✂', title: 'Chế tác thủ công', desc: 'Mỗi thiết kế may thủ công tại Hà Nội' },
            { icon: '🎁', title: 'Gói quà sang trọng', desc: 'Hộp cứng + giấy lụa + thiệp tay' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="text-[40px] mb-4 leading-none" aria-hidden>{icon}</div>
              <h3 className="text-[13px] font-semibold text-[var(--tn-fg-1)] mb-2 uppercase tracking-[0.08em]">
                {title}
              </h3>
              <p className="text-[13px] text-[var(--tn-fg-3)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
