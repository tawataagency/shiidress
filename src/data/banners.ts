import type { CategoryId } from './categories';

import heroShiidressImg from '../assets/images/hero_shiidress_collection_1796139987814.jpg';
import linenMantoImg from '../assets/images/product_linen_manto_1796139987193.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1796139987901.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796139988156.jpg';
import wideDenimImg from '../assets/images/product_wide_denim_1796139988564.jpg';
import shawlBagImg from '../assets/images/product_shawl_bag_1796139988549.jpg';
import poplinShirtSvg from '../assets/images/product_poplin_shirt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleLineShowcase {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-spring-lookbook',
    eyebrow: 'کالکشن تازه شی درس',
    title: 'لطافت لینن و پیراهن‌های میدی',
    subtitle: 'ترکیب مانتوهای کتی سبک با پیراهن‌های یاسی مهتابی — استایل، به لطافت ماه',
    ctaLabel: 'مشاهده مانتو آوا',
    targetProductId: 'shiidress-linen-manto',
    image: heroShiidressImg,
    gradientBg: 'from-[#4d3e75] via-[#67529c] to-[#5a84b0]',
  },
  {
    id: 'slide-midi-dresses',
    eyebrow: 'برش‌های ریزش‌دار و خوش‌فرم',
    title: 'پیراهن میدی پیلیسه ماه‌رو',
    subtitle: 'طیف رنگ یاسی پاستلی و آبی آسمانی با کمربند هم‌رنگ برای استایل مهمانی و عصرانه',
    ctaLabel: 'انتخاب رنگ و سایز',
    targetProductId: 'shiidress-pleated-midi',
    image: midiDressImg,
    gradientBg: 'from-[#564385] via-[#755cb3] to-[#8772bf]',
  },
  {
    id: 'slide-everyday-denim',
    eyebrow: 'کمد کپسولی روزمره',
    title: 'شومیز نخی و شلوار جین واید',
    subtitle: 'استایل راحت و مرتب روزانه با پارچه‌های تمام‌نخ و تن‌خور استاندارد زنانه',
    ctaLabel: 'مشاهده شلوار و ست‌ها',
    targetCategory: 'pants-sets',
    image: wideDenimImg,
    gradientBg: 'from-[#3e648a] via-[#4f7ba6] to-[#69599c]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manto',
    tag: 'پوشاک بیرونی',
    title: 'مانتو و کت‌های لینن',
    subtitle: 'برش راسته و پارچه خنک',
    categoryId: 'manto-coat',
    image: linenMantoImg,
    surfaceGradient: 'from-[#5c498c] via-[#735ca8] to-[#8c74c4]',
  },
  {
    id: 'quad-dresses',
    tag: 'ظرافت مهتابی',
    title: 'پیراهن و دامن پیلیسه',
    subtitle: 'رنگ‌های پاستلی و سیال',
    categoryId: 'dresses',
    image: midiDressImg,
    surfaceGradient: 'from-[#644d99] via-[#7c61b5] to-[#6897c4]',
  },
  {
    id: 'quad-tops',
    tag: 'استایل روزمره',
    title: 'شومیز و کاردیگان بافت',
    subtitle: 'نرم، سبک و چهارفصل',
    categoryId: 'tops-knitwear',
    image: knitCardiganImg,
    surfaceGradient: 'from-[#496d91] via-[#5a84ad] to-[#74a3cc]',
  },
  {
    id: 'quad-scarf',
    tag: 'تکمیل استایل',
    title: 'شال مودال و اکسسوری',
    subtitle: 'هماهنگ با پالت شی درس',
    categoryId: 'scarf-accessories',
    image: shawlBagImg,
    surfaceGradient: 'from-[#5a4c85] via-[#7260a3] to-[#5e8bb8]',
  },
];

export const PARTNER_BRANDS_ROW_1: StyleLineShowcase[] = [
  { id: 'st-linen', name: 'Linen Edit', subtitle: 'الیاف طبیعی و تنفس‌پذیر' },
  { id: 'st-lavender', name: 'Moonlight Lilac', subtitle: 'پالت رنگ اختصاصی یاسی' },
  { id: 'st-everyday', name: 'Everyday Casual', subtitle: 'استایل راحت و کاربردی روزانه' },
  { id: 'st-poplin', name: 'Cotton Poplin', subtitle: 'شومیزهای نخی لطیف' },
  { id: 'st-pleats', name: 'Soft Pleats', subtitle: 'پیراهن و دامن‌های پیلیسه' },
  { id: 'st-denim', name: 'Wide Denim', subtitle: 'شلوارهای جین فاق‌بلند' },
];

export const PARTNER_BRANDS_ROW_2: StyleLineShowcase[] = [
  { id: 'st-modal', name: 'Silk & Modal', subtitle: 'شال‌های سبک و بدون سر خوردن' },
  { id: 'st-knit', name: 'Cozy Knitwear', subtitle: 'بافت‌های نرم چهارفصل' },
  { id: 'st-tailoring', name: 'Minimal Tailoring', subtitle: 'کت و مانتوهای خوش‌فرم' },
  { id: 'st-pastel', name: 'Sky & Cream', subtitle: 'ترکیب رنگ ملایم و آرام' },
  { id: 'st-capsule', name: 'Capsule Wardrobe', subtitle: 'ست‌پذیری آسان قطعات کمد' },
  { id: 'st-shiidress', name: 'SHIIDRESS Studio', subtitle: 'طراحی الهام‌گرفته از مهتاب' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-tops',
    title: 'شومیزهای پاپلین و بافت‌های روزمره',
    subtitle: 'قطعات پایه کمد با پارچه‌های نخی و رنگ‌های پاستلی',
    categoryId: 'tops-knitwear',
    image: poplinShirtSvg,
  },
  {
    id: 'spot-scarves',
    title: 'شال‌های ابریشم‌مودال و ست‌های روزانه',
    subtitle: 'تکمیل استایل زنانه با طیف یاسی، شیری و آبی آسمانی',
    categoryId: 'scarf-accessories',
    image: shawlBagImg,
  },
];
