import type { CategoryId } from './categories';

import linenMantoImg from '../assets/images/product_linen_manto_1796139987193.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1796139987901.jpg';
import knitCardiganImg from '../assets/images/product_knit_cardigan_1796139988156.jpg';
import wideDenimImg from '../assets/images/product_wide_denim_1796139988564.jpg';
import shawlBagImg from '../assets/images/product_shawl_bag_1796139988549.jpg';
import poplinShirtSvg from '../assets/images/product_poplin_shirt.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import trenchCoatSvg from '../assets/images/product_trench_coat.svg';
import linenTrousersSvg from '../assets/images/product_linen_trousers.svg';
import cottonTopSvg from '../assets/images/product_cotton_tshirt.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'shiidress-linen-manto',
    title: 'مانتو کتی لینن شی درس مدل آوا',
    englishModel: 'SHIIDRESS Ava Linen Coat',
    brandName: 'SHIIDRESS',
    categoryId: 'manto-coat',
    categoryLabel: 'مانتو و کت',
    image: linenMantoImg,
    gallery: [linenMantoImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'مانتو کتی خنک با پارچه لینن طبیعی، یقه انگلیسی تمیز و برش راسته مناسب استایل روزمره و اداری.',
    fullDescription:
      'مدل نمونه آوا برای نمایش انتخاب رنگ و سایز مانتوهای کتی در فروشگاه شی درس طراحی شده است. ایستایی مرتب سرشانه، دکمه‌های صدف‌نما و تنفس‌پذیری پارچه لینن باعث می‌شود برای روزهای بهاری و تابستانی انتخابی سبک و خوش‌فرم باشد.',
    variants: [
      {
        id: 'ava-oatmeal-s',
        label: 'نباتی شنی · سایز ۳۶ تا ۳۸ (S)',
        colorName: 'نباتی شنی',
        colorHex: '#dcd3c2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 8,
        image: linenMantoImg,
      },
      {
        id: 'ava-oatmeal-m',
        label: 'نباتی شنی · سایز ۳۸ تا ۴۰ (M)',
        colorName: 'نباتی شنی',
        colorHex: '#dcd3c2',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 5,
        image: linenMantoImg,
      },
      {
        id: 'ava-lavender-l',
        label: 'یاسی ملایم · سایز ۴۰ تا ۴۲ (L)',
        colorName: 'یاسی ملایم',
        colorHex: '#a594cb',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۲ (L)',
        price: 2790000,
        stock: 0,
        image: linenMantoImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۷۰٪ لینن طبیعی + ۳۰٪ ویسکوز خنک' },
      { label: 'قواره و تن‌خور', value: 'راسته استاندارد (Regular Fit)' },
      { label: 'قد مانتو', value: 'حدود ۹۲ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'چهار دکمه جلو و جیب فیلتو دوطرفه' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشو با آب سرد و اتوکشی بخار ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این مدل نمونه پس از شست‌وشو آبرفت دارد؟',
        answer:
          'در مشخصات نمونه، پارچه ترکیبی لینن و ویسکوز با شست‌وشوی ملایم و آب ۳۰ درجه تغییر فرم محسوسی ندارد و بهتر است به‌صورت آویزان خشک شود.',
      },
      {
        question: 'برای انتخاب بین سایز S و M چه معیاری مناسب‌تر است؟',
        answer:
          'اگر استایل آزادتر و پوشیدن روی شومیز یا بافت را ترجیح می‌دهید، سایز بزرگ‌تر را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'shiidress-pleated-midi',
    title: 'پیراهن میدی پیلیسه شی درس مدل ماه‌رو',
    englishModel: 'SHIIDRESS Mahroo Pleated Midi',
    brandName: 'SHIIDRESS',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: midiDressImg,
    gallery: [midiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'جدید',
    bestSellerRank: 2,
    shortDescription:
      'پیراهن میدی با پیلیسه‌های ظریف ریزش‌دار، کمربند هم‌رنگ و رنگ یاسی الهام‌گرفته از هویت شی درس.',
    fullDescription:
      'پیراهن میدی ماه‌رو نمونه‌ای از لباس‌های لطیف و خوش‌فرم برای مهمانی‌های عصرانه، دورهمی‌ها و استایل لایه‌ای همراه با کت لینن است. کمربند قابل تنظیم به تناسب بهتر کمر کمک می‌کند.',
    variants: [
      {
        id: 'mahroo-lilac-s',
        label: 'یاسی پاستلی · سایز ۳۶ تا ۳۸ (S)',
        colorName: 'یاسی پاستلی',
        colorHex: '#b39cd0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S)',
        price: 2350000,
        originalPrice: 2750000,
        stock: 10,
        image: midiDressImg,
      },
      {
        id: 'mahroo-lilac-m',
        label: 'یاسی پاستلی · سایز ۳۸ تا ۴۰ (M)',
        colorName: 'یاسی پاستلی',
        colorHex: '#b39cd0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 2350000,
        originalPrice: 2750000,
        stock: 6,
        image: midiDressImg,
      },
      {
        id: 'mahroo-sky-m',
        label: 'آبی آسمانی · سایز ۳۸ تا ۴۰ (M)',
        colorName: 'آبی آسمانی',
        colorHex: '#7da8c9',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۰ (M)',
        price: 2420000,
        stock: 4,
        image: midiDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر پیلیسه‌شده با آستر نخی سبک' },
      { label: 'قد لباس', value: 'میدی (حدود ۱۱۸ سانتی‌متر)' },
      { label: 'اکسسوری همراه', value: 'کمربند پارچه‌ای هم‌رنگ قابل گره زدن' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی بدون چنگ زدن برای حفظ خطوط پیلیسه' },
    ],
    faqs: [
      {
        question: 'آیا پیراهن آستر داخلی دارد؟',
        answer: 'بله، در مشخصات نمونه این مدل از آستر سبک هم‌رنگ در بخش دامن و بالاتنه استفاده شده است.',
      },
    ],
  },
  {
    id: 'shiidress-knit-cardigan',
    title: 'کاردیگان بافت دکمه‌دار شی درس مدل ابر',
    englishModel: 'SHIIDRESS Abr Knit Cardigan',
    brandName: 'SHIIDRESS',
    categoryId: 'tops-knitwear',
    categoryLabel: 'شومیز و بافت',
    image: knitCardiganImg,
    gallery: [knitCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ژاکت بافت کبریتی نرم با خرج‌کار آبی پرستو و دکمه‌های هم‌رنگ برای استایل لایه‌ای روزمره.',
    fullDescription:
      'کاردیگان ابر ترکیبی از بافت لطیف پنبه‌اکریلیک و جزئیات رنگی آرام است که روی تیشرت سفید یا همراه با شلوار جین و لینن استایلی مرتب و صمیمی می‌سازد.',
    variants: [
      {
        id: 'abr-cream-s',
        label: 'کرم با خرج‌کار آبی · سایز ۳۶ تا ۴۰ (S/M)',
        colorName: 'کرم و آبی پاستلی',
        colorHex: '#6c82b5',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۴۰ (S/M)',
        price: 1780000,
        originalPrice: 2100000,
        stock: 12,
        image: knitCardiganImg,
      },
      {
        id: 'abr-cream-l',
        label: 'کرم با خرج‌کار آبی · سایز ۴۰ تا ۴۴ (L/XL)',
        colorName: 'کرم و آبی پاستلی',
        colorHex: '#6c82b5',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۴ (L/XL)',
        price: 1780000,
        originalPrice: 2100000,
        stock: 7,
        image: knitCardiganImg,
      },
      {
        id: 'abr-lilac-sm',
        label: 'کرم با خرج‌کار یاسی · سایز ۳۶ تا ۴۰ (S/M)',
        colorName: 'کرم و یاسی',
        colorHex: '#8d72c7',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۴۰ (S/M)',
        price: 1840000,
        stock: 5,
        image: knitCardiganImg,
      },
    ],
    specs: [
      { label: 'بافت و الیاف (نمونه)', value: '۶۵٪ نخ پنبه لطیف + ۳۵٪ الیاف ضدپرز' },
      { label: 'طراحی یقه', value: 'یقه هفت باز با سرآستین کشباف' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و عصرهای خنک بهار' },
      { label: 'نکته نگهداری', value: 'خشک کردن روی سطح صاف برای جلوگیری از کشیدگی' },
    ],
    faqs: [
      {
        question: 'آیا بافت کاردیگان پرزدهی دارد؟',
        answer: 'در طراحی نمونه از الیاف تابیده فشرده استفاده شده تا با شست‌وشوی ملایم ظاهر یکدست خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'shiidress-wide-denim',
    title: 'شلوار جین واید فاق‌بلند شی درس مدل رها',
    englishModel: 'SHIIDRESS Raha Wide Jeans',
    brandName: 'SHIIDRESS',
    categoryId: 'pants-sets',
    categoryLabel: 'شلوار و ست روزمره',
    image: wideDenimImg,
    gallery: [wideDenimImg, linenTrousersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار جین دمپا گشاد با فاق بلند، شست آبی روشن کلاسیک و راحتی بالا برای استفاده روزانه.',
    fullDescription:
      'مدل رها یک شلوار جین استاندارد روزمره با برش واید متعادل است که هم با کتانی سفید و هم با لوفر چرمی و شومیز پاپلین به‌راحتی ست می‌شود.',
    variants: [
      {
        id: 'raha-light-36',
        label: 'آبی یخی روشن · سایز ۳۶',
        colorName: 'آبی یخی روشن',
        colorHex: '#7da5c9',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۶ (26)',
        price: 1950000,
        originalPrice: 2290000,
        stock: 11,
        image: wideDenimImg,
      },
      {
        id: 'raha-light-38',
        label: 'آبی یخی روشن · سایز ۳۸',
        colorName: 'آبی یخی روشن',
        colorHex: '#7da5c9',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۸ (28)',
        price: 1950000,
        originalPrice: 2290000,
        stock: 9,
        image: wideDenimImg,
      },
      {
        id: 'raha-navy-40',
        label: 'آبی کاربنی · سایز ۴۰',
        colorName: 'آبی کاربنی',
        colorHex: '#2f4b70',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۴۰ (30)',
        price: 1990000,
        stock: 4,
        image: wideDenimImg,
      },
    ],
    specs: [
      { label: 'جنس جین (نمونه)', value: 'دنیم ۱۲ اونس تمام‌نخ با ایستایی خوش‌فرم' },
      { label: 'برش و فاق', value: 'فاق بلند (High-Waist) و دمپا واید راسته' },
      { label: 'قد شلوار', value: 'حدود ۱۰۴ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شلوار کشسانی دارد؟',
        answer: 'برای حفظ فرم پاچه واید، در مدل نمونه از دنیم با درصد کشسانی بسیار کم (۱٪) استفاده شده است.',
      },
    ],
  },
  {
    id: 'shiidress-modal-shawl-set',
    title: 'شال ابریشم‌مودال پاستلی شی درس مدل سها',
    englishModel: 'SHIIDRESS Soha Pastel Shawl',
    brandName: 'SHIIDRESS',
    categoryId: 'scarf-accessories',
    categoryLabel: 'شال و اکسسوری',
    image: shawlBagImg,
    gallery: [shawlBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'شال سبک و خنک با ترکیب رنگ یاسی و آبی پاستلی، لبه ریش‌دار ظریف و ایستایی راحت روی سر.',
    fullDescription:
      'شال سها با الهام از پالت مهتابی شی درس طراحی شده است. بافت لطیف مودال و ابریشم مصنوعی سر نمی‌خورد و با مانتوهای کرم، سفید، طوسی و یاسی هماهنگی چشم‌نوازی دارد.',
    variants: [
      {
        id: 'soha-lilac-sky',
        label: 'ترکیب یاسی و آبی آسمانی',
        colorName: 'یاسی و آبی آسمانی',
        colorHex: '#b49ee0',
        optionGroupLabel: 'ابعاد',
        optionValue: '۷۵ × ۱۹۰ سانتی‌متر',
        price: 780000,
        originalPrice: 920000,
        stock: 18,
        image: shawlBagImg,
      },
      {
        id: 'soha-ivory-pearl',
        label: 'نباتی و یاسی روشن',
        colorName: 'نباتی و یاسی روشن',
        colorHex: '#e6dfd5',
        optionGroupLabel: 'ابعاد',
        optionValue: '۷۵ × ۱۹۰ سانتی‌متر',
        price: 780000,
        stock: 12,
        image: shawlBagImg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'مودال ابریشم‌نما سبک و تنفس‌پذیر' },
      { label: 'ابعاد', value: '۱۹۰ × ۷۵ سانتی‌متر' },
      { label: 'حاشیه', value: 'ریش‌دوزی ظریف دست‌دوز' },
    ],
    faqs: [
      {
        question: 'آیا این شال روی سر سر می‌خورد؟',
        answer: 'خیر، بافت مات مودال در مشخصات نمونه طوری در نظر گرفته شده که بدون نیاز به گیره روی سر ثابت بماند.',
      },
    ],
  },
  {
    id: 'shiidress-poplin-shirt',
    title: 'شومیز پاپلین نخی اورسایز شی درس مدل آوین',
    englishModel: 'SHIIDRESS Avin Poplin Shirt',
    brandName: 'SHIIDRESS',
    categoryId: 'tops-knitwear',
    categoryLabel: 'شومیز و بافت',
    image: poplinShirtSvg,
    gallery: [poplinShirtSvg, wideDenimImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز سفید کلاسیک با برش ریلکس، یقه برگردان خوش‌ایست و جیب سینه کاربردی.',
    fullDescription:
      'شومیز آوین یکی از قطعات پایه کمد کپسولی بانوان است که در تمام طول سال با شلوار جین، دامن پیلیسه یا زیر مانتوی کتی قابل استفاده است.',
    variants: [
      {
        id: 'avin-white-sm',
        label: 'سفید صدفی · سایز ۳۶ تا ۴۰ (S/M)',
        colorName: 'سفید صدفی',
        colorHex: '#f1eff5',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۴۰ (S/M)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 14,
        image: poplinShirtSvg,
      },
      {
        id: 'avin-lilac-l',
        label: 'یاسی روشن · سایز ۴۰ تا ۴۴ (L/XL)',
        colorName: 'یاسی روشن',
        colorHex: '#c8b8eb',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۴ (L/XL)',
        price: 1420000,
        stock: 7,
        image: poplinShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین ۱۰۰٪ نخ پنبه با بافت متراکم' },
      { label: 'قواره', value: 'اورسایز متعادل با سرشانه افتاده' },
      { label: 'قد شومیز', value: 'حدود ۷۴ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا شومیز سفید بدن‌نما است؟',
        answer: 'تراکم بافت پاپلین در این مدل نمونه طوری انتخاب شده که در نور روز پوشیدگی مناسبی داشته باشد.',
      },
    ],
  },
  {
    id: 'shiidress-pleated-skirt',
    title: 'دامن میدی پیلیسه کمرکش شی درس مدل نیلا',
    englishModel: 'SHIIDRESS Nila Pleated Skirt',
    brandName: 'SHIIDRESS',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی ریزش‌دار با کمرکش راحت، گره تزیینی و حرکت سیال مناسب استایل کژوال و مهمانی.',
    fullDescription:
      'دامن نیلا به‌سادگی با شومیز آوین یا کاردیگان ابر ترکیب می‌شود و بدون ایجاد حجم اضافه در کمر، فرم کشیده و ظریفی ایجاد می‌کند.',
    variants: [
      {
        id: 'nila-lilac-free',
        label: 'یاسی مهتابی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'یاسی مهتابی',
        colorHex: '#9c82db',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1590000,
        originalPrice: 1850000,
        stock: 15,
        image: pleatedSkirtSvg,
      },
      {
        id: 'nila-plum-free',
        label: 'آلویی تیره · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'آلویی تیره',
        colorHex: '#4b3773',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1590000,
        stock: 6,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'کرپ مازراتی لطیف ضدچروک' },
      { label: 'کمر', value: 'کش‌پهن مخفی با بند گره‌ای' },
      { label: 'قد دامن', value: 'حدود ۸۶ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'shiidress-trench-coat',
    title: 'ترنچ‌کت بهاره کمربنددار شی درس مدل باران',
    englishModel: 'SHIIDRESS Baran Trench Coat',
    brandName: 'SHIIDRESS',
    categoryId: 'manto-coat',
    categoryLabel: 'مانتو و کت',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'ترنچ‌کت کلاسیک دو ردیف دکمه با کمربند سگک‌دار و آستر سبک مناسب هوای بهاری و پاییزی.',
    fullDescription:
      'ترنچ‌کت باران با رنگ بژ کلاسیک و برش دقیق یقه، روی لباس‌های روزمره یا رسمی جلوه‌ای منظم و شیک می‌سازد.',
    variants: [
      {
        id: 'baran-beige-s',
        label: 'بژ کلاسیک · سایز ۳۶ تا ۳۸ (S)',
        colorName: 'بژ کلاسیک',
        colorHex: '#d4c6b0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S)',
        price: 3450000,
        stock: 6,
        image: trenchCoatSvg,
      },
      {
        id: 'baran-beige-m',
        label: 'بژ کلاسیک · سایز ۳۸ تا ۴۲ (M/L)',
        colorName: 'بژ کلاسیک',
        colorHex: '#d4c6b0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۲ (M/L)',
        price: 3450000,
        stock: 4,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'پارچه رویه (نمونه)', value: 'کتان گاباردین ضدآب سبک' },
      { label: 'آستر', value: 'ساتن مات هم‌رنگ' },
      { label: 'قد کت', value: 'حدود ۱۰۸ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'shiidress-linen-trousers',
    title: 'شلوار لینن راسته پیلی‌دار شی درس مدل سپیده',
    englishModel: 'SHIIDRESS Sepideh Linen Pants',
    brandName: 'SHIIDRESS',
    categoryId: 'pants-sets',
    categoryLabel: 'شلوار و ست روزمره',
    image: linenTrousersSvg,
    gallery: [linenTrousersSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار خنک فاق‌بلند با دو پیلی ظریف در جلو و کمرپهن مرتب، هم‌ست با مانتو لینن آوا.',
    fullDescription:
      'سپیده انتخابی سبک و راحت برای روزهای گرم است که همراه با شومیز نخی یا مانتوی کتی لینن، استایلی یکدست و مینیمال می‌سازد.',
    variants: [
      {
        id: 'sepideh-ivory-38',
        label: 'شیری طوسی · سایز ۳۸',
        colorName: 'شیری طوسی',
        colorHex: '#dcd7e3',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1640000,
        originalPrice: 1890000,
        stock: 9,
        image: linenTrousersSvg,
      },
      {
        id: 'sepideh-ivory-40',
        label: 'شیری طوسی · سایز ۴۰',
        colorName: 'شیری طوسی',
        colorHex: '#dcd7e3',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1640000,
        stock: 5,
        image: linenTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'لینن ترکیبی خنک با کش مخفی پشت کمر' },
      { label: 'جیب', value: 'دو جیب کاربردی در طرفین' },
      { label: 'قد شلوار', value: 'حدود ۱۰۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'shiidress-cotton-top',
    title: 'تیشرت نخی روزمره شی درس مدل ساحل',
    englishModel: 'SHIIDRESS Sahel Cotton Tee',
    brandName: 'SHIIDRESS',
    categoryId: 'tops-knitwear',
    categoryLabel: 'شومیز و بافت',
    image: cottonTopSvg,
    gallery: [cottonTopSvg],
    hasVariants: false,
    shortDescription:
      'تیشرت پایه تمام‌پنبه با یقه گرد کشباف و رنگ آبی خاکی الهام‌گرفته از آسمان شب.',
    fullDescription:
      'تیشرت ساحل با دوخت تمیز سرشانه و پارچه نرم سوپرکامپکت، قطعه‌ای کاربردی برای پوشیدن زیر کت و کاردیگان یا استایل راحت روزانه است.',
    variants: [
      {
        id: 'sahel-sky-free',
        label: 'آبی خاکی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'آبی خاکی',
        colorHex: '#7da2be',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 690000,
        originalPrice: 820000,
        stock: 22,
        image: cottonTopSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: '۱۰۰٪ پنبه سوپرکامپکت بدون پرزدهی' },
      { label: 'قواره', value: 'راحت روزمره (Relaxed Fit)' },
      { label: 'یقه', value: 'گرد کشباف مقاوم در برابر گشاد شدن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
