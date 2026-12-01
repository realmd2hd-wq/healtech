export type Language = 'ko' | 'en';

export interface LocalizedText {
  ko: string;
  en: string;
}

export type DisplayFontOption =
  | 'Outfit'
  | 'Plus Jakarta Sans'
  | 'Bricolage Grotesque'
  | 'Playfair Display'
  | 'Cormorant Garamond';

export type BodyFontOption =
  | 'Plus Jakarta Sans'
  | 'DM Sans'
  | 'Noto Sans KR'
  | 'Noto Serif KR';

export type RadiusStyle = 'sharp' | 'refined' | 'soft';

export type ThemePresetId =
  | 'healtech-white-orange'
  | 'warm-ivory-amber'
  | 'clinical-slate-orange'
  | 'obsidian-orange-dark';

export interface ThemeSettings {
  presetId: ThemePresetId;
  bgColor: string;
  surfaceColor: string;
  surfaceElevatedColor: string;
  borderColor: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  accentHoverColor: string;
  displayFont: DisplayFontOption;
  bodyFont: BodyFontOption;
  radiusStyle: RadiusStyle;
}

export interface StudioMetric {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverable: LocalizedText;
  turnaround: LocalizedText;
}

export type PortfolioCategory = 'implant' | 'digital' | 'sterilization' | 'xray';

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  client: string;
  year: string;
  title: LocalizedText;
  summary: LocalizedText;
  specs?: LocalizedText;
  outcome: LocalizedText;
  image: string;
  imageBgLight?: boolean;
  featured: boolean;
}

export type PostStatus = 'published' | 'draft';

export interface JournalPost {
  id: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  category: LocalizedText;
  author: LocalizedText;
  publishedAt: string;
  readTime: LocalizedText;
  coverImage: string;
  status: PostStatus;
}

export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  company: string;
  serviceType: string;
  budget: string;
  message: string;
  createdAt: string;
  status: InquiryStatus;
}

export interface CompanyRevenuePoint {
  year: string;
  amountUsdK: number;
  label: string;
}

export interface SiteContent {
  brandName: LocalizedText;
  logoUrl: string;
  companySlogan: LocalizedText;
  companyIdentityBody: LocalizedText;
  companyPhilosophy: LocalizedText;
  companyVision: LocalizedText;
  companyMission: LocalizedText;
  companyHistory: LocalizedText;
  companyRevenueSummary: LocalizedText;
  companyRevenueSeries: CompanyRevenuePoint[];
  companyPdfUrl: string;
  heroKicker: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  heroPrimaryCta: LocalizedText;
  heroSecondaryCta: LocalizedText;
  heroImage: string;
  metrics: StudioMetric[];
  servicesTitle: LocalizedText;
  servicesSubtitle: LocalizedText;
  services: ServiceItem[];
  portfolioTitle: LocalizedText;
  portfolioSubtitle: LocalizedText;
  journalTitle: LocalizedText;
  journalSubtitle: LocalizedText;
  contactTitle: LocalizedText;
  contactSubtitle: LocalizedText;
  contactEmail: string;
  formspreeEndpoint: string;
  footerTagline: LocalizedText;
}

export interface StudioDatabase {
  theme: ThemeSettings;
  site: SiteContent;
  portfolio: PortfolioItem[];
  posts: JournalPost[];
  inquiries: InquiryItem[];
  updatedAt: string;
}
