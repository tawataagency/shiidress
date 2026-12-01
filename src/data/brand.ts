export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'shiidress',
  persianName: 'شی درس',
  latinName: 'SHIIDRESS',
  domainTitle: 'پوشاک زنانه، استایل روزمره و مد روز',
  slogan: 'استایل، به لطافت ماه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی شی درس برای نمایش مانتو، پیراهن، شومیز، بافت و ست‌های روزمره زنانه با تمرکز بر انتخاب شفاف رنگ و سایز.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزها و موجودی‌ها نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/285462995_1092485341676474_7386856528099834195_n_6e4c7fd0.jpg`,
  palette: {
    primary: '#7d5bc7',
    primaryHover: '#6b49b5',
    primarySoft: 'rgba(125, 91, 199, 0.12)',
    secondary: '#4d8cb8',
    background: '#fbfafe',
    surface: '#ffffff',
    surfaceAlt: '#f4f0fb',
    text: '#231d33',
    muted: '#6c6482',
    border: '#e9e3f4',
    dark: '#4d3e75',
    darkElevated: '#604e8f',
  },
  searchKeywords: [
    'مانتو لینن',
    'پیراهن میدی',
    'کاردیگان بافت',
    'شومیز نخی',
    'شلوار جین واید',
    'شال مودال',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
