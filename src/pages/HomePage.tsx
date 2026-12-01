import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import midiDressImg from '../assets/images/product_midi_dress_1796139987901.jpg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  const topsAndAccessories = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.categoryId === 'tops-knitwear' || p.categoryId === 'scarf-accessories'
      ),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Soft Lavender-Sky Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-gradient-to-br from-[#564582] via-[#67549c] to-[#527aa6] text-white pt-10 pb-10 sm:pb-12"
      >
        {/* Top White-to-Lavender Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-[#ebe4fa] mt-1">
              منتخب مانتوها، پیراهن‌ها و پوشاک روزمره با رنگ‌بندی و موجودی نمونه
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-white text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-white text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#d5c6f7]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-white/90 group-hover:text-white">
                  <span>مشاهده مدل‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-white/95 p-1.5 shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform overflow-hidden">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card & Category Tabs */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`پوشاک ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} مدل`}
            actionLabel="نمایش همه"
            onAction={() => setActiveCategory('all')}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          <HorizontalProductCarousel
            products={filteredCatalog}
            promoBanner={
              <button
                type="button"
                onClick={() => navigate('/product/shiidress-linen-manto')}
                className="w-full rounded-[22px] bg-gradient-to-b from-[#8b6bd4] via-[#7356bd] to-[#5a84b3] text-white p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                    <Sparkles className="w-6 h-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    انتخاب‌های منتخب {BRAND.persianName}
                  </h3>
                  <p className="text-[11px] text-[#e6dcf9] leading-relaxed">
                    طراحی مینیمال، پارچه‌های لطیف و سایزبندی شفاف
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[var(--brand-text)] text-xs font-bold">
                  <span>مشاهده مانتو آوا</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </div>
              </button>
            }
          />
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner (Airy Pastel Lavender & Sky) */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#f1ebfc] via-[#eae3fa] to-[#e2eef8] text-[var(--brand-text)] border border-[var(--brand-border)] p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-bold text-[var(--brand-primary)]">
                کالکشن مهتابی {BRAND.persianName}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                پیراهن‌های میدی و دامن‌های پیلیسه
              </h2>
              <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1.5 leading-relaxed">
                طیف رنگ یاسی پاستلی و آبی آسمانی با پارچه‌های سبک و ریزش‌دار برای استایل مهمانی و روزمره
              </p>
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/shiidress-pleated-midi')}
                  className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده پیراهن ماه‌رو
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('dresses');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-[var(--brand-surface-alt)] text-[var(--brand-text)] border border-[var(--brand-border)] text-xs font-semibold transition-colors cursor-pointer"
                >
                  همه پیراهن‌ها و دامن‌ها
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-white p-2 shadow-md border border-[var(--brand-border)]/70 shrink-0">
              <img
                src={midiDressImg}
                alt="پیراهن میدی پیلیسه شی درس"
                loading="lazy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Tops & Accessories Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F8F7FA] p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="شومیز، بافت و تکمیل استایل"
              subtitle="شومیز پاپلین، کاردیگان و شال مودال"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('tops-knitwear');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={topsAndAccessories} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Style Collections Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Style Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
