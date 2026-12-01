import type { CategoryId } from './categories';

import linenMantoImg from '../assets/images/product_linen_manto_1796139987193.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1796139987901.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796139988156.jpg';
import wideDenimImg from '../assets/images/product_wide_denim_1796139988564.jpg';
import shawlBagImg from '../assets/images/product_shawl_bag_1796139988549.jpg';
import poplinShirtSvg from '../assets/images/product_poplin_shirt.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-linen-manto',
    title: 'مانتو لینن',
    coverImage: linenMantoImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'مانتو کتی لینن مدل آوا',
        caption: 'برش تمیز، پارچه خنک و تن‌خور مرتب برای استایل روزمره و محل کار.',
        accentLabel: 'کالکشن بهار',
        targetProductId: 'shiidress-linen-manto',
        gradientClass: 'from-[#4d3e75] via-[#66519c] to-[#5c86b0]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ نباتی و یاسی در سایزهای مختلف',
        caption: 'مشاهده دقیق موجودی سایزها و جزئیات پارچه در صفحه محصول.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'shiidress-linen-manto',
        gradientClass: 'from-[#564385] via-[#755cb3] to-[#4d3e75]',
      },
    ],
  },
  {
    id: 'story-midi-dress',
    title: 'پیراهن یاسی',
    coverImage: midiDressImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پیراهن میدی پیلیسه مدل ماه‌رو',
        caption: 'ترکیب رنگ یاسی مهتابی و ریزش لطیف کرپ برای استایل مهمانی و عصرانه.',
        accentLabel: 'انتخاب طراح',
        targetProductId: 'shiidress-pleated-midi',
        gradientClass: 'from-[#584587] via-[#7a61b8] to-[#554382]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت ابر',
    coverImage: knitCardiganImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'کاردیگان بافت دکمه‌دار مدل ابر',
        caption: 'بافت پنبه‌ای نرم با خرج‌کار آبی پرستو، مناسب استایل لایه‌ای.',
        accentLabel: 'بافت چهارفصل',
        targetProductId: 'shiidress-knit-cardigan',
        gradientClass: 'from-[#435b82] via-[#5378a6] to-[#4d3e75]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'جین واید',
    coverImage: wideDenimImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار جین واید فاق‌بلند مدل رها',
        caption: 'برش راحت روزمره با شست آبی روشن؛ قابل ست شدن با شومیز و مانتو کتی.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'shiidress-wide-denim',
        gradientClass: 'from-[#3f6185] via-[#4f7ba8] to-[#584a87]',
      },
    ],
  },
  {
    id: 'story-shawl',
    title: 'شال پاستلی',
    coverImage: shawlBagImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'شال ابریشم‌مودال مدل سها',
        caption: 'طیف رنگ یاسی و آبی آسمانی با ایستایی سبک روی سر.',
        accentLabel: 'تکمیل استایل',
        targetProductId: 'shiidress-modal-shawl-set',
        gradientClass: 'from-[#564485] via-[#6e5aa3] to-[#507ba3]',
      },
    ],
  },
  {
    id: 'story-poplin',
    title: 'شومیز نخی',
    coverImage: poplinShirtSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'شومیز پاپلین اورسایز مدل آوین',
        caption: 'نخ پنبه خنک در دو رنگ سفید صدفی و یاسی روشن برای ست‌های روزانه.',
        accentLabel: 'پایه کمد',
        targetProductId: 'shiidress-poplin-shirt',
        gradientClass: 'from-[#4d3e75] via-[#675596] to-[#526d94]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پیلیسه',
    coverImage: pleatedSkirtSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'دامن میدی پیلیسه مدل نیلا',
        caption: 'کمرکش راحت و ریزش منظم در رنگ یاسی و آلویی تیره.',
        accentLabel: 'کالکشن پیلیسه',
        targetProductId: 'shiidress-pleated-skirt',
        gradientClass: 'from-[#5b448f] via-[#7c5eb8] to-[#4d3e75]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ‌کت',
    coverImage: trenchCoatSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'ترنچ‌کت بهاره مدل باران',
        caption: 'برش کلاسیک دو ردیف دکمه با کمربند قابل تنظیم.',
        accentLabel: 'استایل کلاسیک',
        targetProductId: 'shiidress-trench-coat',
        gradientClass: 'from-[#594f6e] via-[#70648a] to-[#4d3e75]',
      },
    ],
  },
];
