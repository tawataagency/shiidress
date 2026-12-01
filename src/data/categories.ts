export type CategoryId =
  | 'all'
  | 'manto-coat'
  | 'dresses'
  | 'tops-knitwear'
  | 'pants-sets'
  | 'scarf-accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های نمونه پوشاک زنانه و استایل روزمره در فروشگاه شی درس',
  },
  {
    id: 'manto-coat',
    title: 'مانتو و کت',
    shortTitle: 'مانتو',
    description: 'مانتوهای لینن، کت‌های کژوال و ترنچ‌کت‌های روزمره زنانه',
  },
  {
    id: 'dresses',
    title: 'پیراهن و دامن',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی، مدل‌های پیلیسه و دامن‌های استایل چهارفصل',
  },
  {
    id: 'tops-knitwear',
    title: 'شومیز و بافت',
    shortTitle: 'شومیز',
    description: 'شومیزهای نخی، کاردیگان‌های بافت و بالاپوش‌های روزمره',
  },
  {
    id: 'pants-sets',
    title: 'شلوار و ست روزمره',
    shortTitle: 'شلوار',
    description: 'شلوارهای جین واید، شلوار لینن راسته و ست‌های کژوال',
  },
  {
    id: 'scarf-accessories',
    title: 'شال و اکسسوری',
    shortTitle: 'شال',
    description: 'شال‌های ابریشم‌مودال پاستلی و کیف‌های تکمیل‌کننده استایل',
  },
];
