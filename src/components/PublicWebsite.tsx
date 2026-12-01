import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Globe,
  Layers,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  InquiryItem,
  JournalPost,
  Language,
  PortfolioCategory,
  PortfolioItem,
  StudioDatabase,
} from '../types/studio';
import { isLightBackground } from '../utils/themeUtils';
import { CompanyProfileView } from './CompanyProfileView';
import { ProductSolutionsView } from './ProductSolutionsView';
import { StudioImage } from './StudioImage';

interface PublicWebsiteProps {
  db: StudioDatabase;
  lang: Language;
  onToggleLang: () => void;
  onOpenAdmin: () => void;
  onSubmitInquiry: (inquiry: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>) => Promise<void>;
}

type PublicPage = 'home' | 'company' | 'solutions';

const UI_COPY = {
  ko: {
    navCompany: '회사 소개서',
    navSolutions: '제품 솔루션',
    navJournal: '인사이트',
    navContact: '문의하기',
    navAdmin: '관리자',
    langSwitchLabel: 'English',
    filterAll: '전체 품목',
    filterImplant: '임플란트 · 부자재',
    filterDigital: 'CBCT · CAD/CAM · AI',
    filterSterilization: '구강센서 소독기 SAFE-D',
    filterXray: '포터블 엑스레이',
    viewCaseStudy: '상세 스펙 보기',
    outcomeLabel: '도입 · 수출 실적',
    specsLabel: '주요 사양',
    deliverableLabel: '지원 범위',
    readArticle: '자세히 읽기',
    noPosts: '현재 발행된 게시글이 없습니다. 관리자 대시보드에서 첫 게시글을 작성해 보세요.',
    contactName: '성함 / 담당자명',
    contactEmail: '이메일 주소',
    contactCompany: '병원명 또는 기업명',
    contactService: '문의 분야',
    contactBudget: '예상 도입 / 계약 규모',
    contactMessage: '문의 상세 내용 및 희망 일정',
    contactSubmit: '상담 · 견적 문의하기',
    contactSending: '전송 중...',
    contactSuccessTitle: '문의가 정상적으로 접수되었습니다.',
    contactSuccessBody: '전담 메디칼·치과 컨설턴트가 검토 후 영업일 기준 24시간 이내에 연락드리겠습니다.',
    contactNewInquiry: '추가 문의 작성하기',
    contactEmailError: '올바른 이메일 주소를 입력해 주세요.',
    contactRequiredError: '성함, 이메일, 문의 내용을 모두 입력해 주세요.',
    serviceOptions: [
      '구강센서 전문 소독기 SAFE-D 도입 · 수출',
      '임플란트 및 서지컬 부자재 공급 문의',
      '3D CBCT · 구강스캐너 · CAD/CAM AI SW 패키지',
      '치과용 / 의료용 포터블 엑스레이 도입',
      '식약처(MFDS) · FDA · CE MDR 인허가 컨설팅',
    ],
    budgetOptions: [
      '3,000만원 ~ 5,000만원',
      '5,000만원 ~ 1억원',
      '1억원 ~ 3억원',
      '3억원 이상 / 연간 OEM 협의',
    ],
    footerAdmin: '관리자 대시보드',
    footerRights: 'All rights reserved.',
    closeLabel: '닫기',
  },
  en: {
    navCompany: 'Company',
    navSolutions: 'Solutions',
    navJournal: 'Insights',
    navContact: 'Contact',
    navAdmin: 'Admin',
    langSwitchLabel: '한국어',
    filterAll: 'All Lines',
    filterImplant: 'Implants & Accessories',
    filterDigital: 'CBCT · CAD/CAM · AI',
    filterSterilization: 'SAFE-D Sterilizer',
    filterXray: 'Portable X-Ray',
    viewCaseStudy: 'Specifications',
    outcomeLabel: 'Clinical & Export Impact',
    specsLabel: 'Technical Specifications',
    deliverableLabel: 'Scope of Support',
    readArticle: 'Read Briefing',
    noPosts: 'No published insights yet. Create and publish your first briefing in the Admin Dashboard.',
    contactName: 'Your Name',
    contactEmail: 'Work Email',
    contactCompany: 'Hospital, Clinic or Company',
    contactService: 'Inquiry Type',
    contactBudget: 'Estimated Project Volume',
    contactMessage: 'Device Interest, Regulatory Needs & Timeline',
    contactSubmit: 'Submit Consultation Request',
    contactSending: 'Sending...',
    contactSuccessTitle: 'Your consultation request has been received.',
    contactSuccessBody: 'Our medical and regulatory advisory team will respond within one business day.',
    contactNewInquiry: 'Send Another Inquiry',
    contactEmailError: 'Please enter a valid email address.',
    contactRequiredError: 'Please fill in your name, email, and inquiry details.',
    serviceOptions: [
      'SAFE-D Intraoral Sensor UV-C Sterilizer',
      'Dental Implants & Surgical Accessories',
      '3D CBCT · Intraoral Scanner · CAD/CAM AI SW',
      'Dental & Medical Portable X-Ray System',
      'MFDS · FDA · CE MDR Regulatory Consulting',
    ],
    budgetOptions: [
      '$30,000 – $50,000',
      '$50,000 – $100,000',
      '$100,000 – $300,000',
      '$300,000+ / Annual OEM Contract',
    ],
    footerAdmin: 'Admin CMS',
    footerRights: 'All rights reserved.',
    closeLabel: 'Close',
  },
};

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({
  db,
  lang,
  onToggleLang,
  onOpenAdmin,
  onSubmitInquiry,
}) => {
  const t = UI_COPY[lang];
  const { site, portfolio, posts, theme } = db;
  const lightCanvas = isLightBackground(theme.bgColor);
  const isKo = lang === 'ko';

  const [activePage, setActivePage] = useState<PublicPage>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workFilter, setWorkFilter] = useState<'all' | PortfolioCategory>('all');
  const [activeWork, setActiveWork] = useState<PortfolioItem | null>(null);
  const [activePost, setActivePost] = useState<JournalPost | null>(null);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formService, setFormService] = useState(UI_COPY[lang].serviceOptions[0]);
  const [formBudget, setFormBudget] = useState(UI_COPY[lang].budgetOptions[1]);
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    setFormService(UI_COPY[lang].serviceOptions[0]);
    setFormBudget(UI_COPY[lang].budgetOptions[1]);
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveWork(null);
        setActivePost(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateToPage = (page: PublicPage, hashId?: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (hashId) {
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredWorks = useMemo(() => {
    if (workFilter === 'all') return portfolio;
    return portfolio.filter((item) => item.category === workFilter);
  }, [portfolio, workFilter]);

  const publishedPosts = useMemo(
    () => posts.filter((post) => post.status === 'published'),
    [posts]
  );

  const getCategoryLabel = (cat: PortfolioCategory) => {
    if (cat === 'implant') return t.filterImplant;
    if (cat === 'digital') return t.filterDigital;
    if (cat === 'sterilization') return t.filterSterilization;
    return t.filterXray;
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setFormError(t.contactRequiredError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formEmail.trim())) {
      setFormError(t.contactEmailError);
      return;
    }

    setFormSubmitting(true);
    try {
      await onSubmitInquiry({
        name: formName.trim(),
        email: formEmail.trim(),
        company: formCompany.trim(),
        serviceType: formService,
        budget: formBudget,
        message: formMessage.trim(),
      });
      setFormSubmitted(true);
      setFormName('');
      setFormEmail('');
      setFormCompany('');
      setFormMessage('');
    } catch (err) {
      const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
      setFormError(
        isKo
          ? `문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.${detail}`
          : `Failed to send inquiry. Please try again shortly.${detail}`
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: 'var(--studio-bg)',
        color: 'var(--studio-text)',
      }}
    >
      {/* Top Bar: Strict 3-Zone Contract */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--studio-bg) 92%, transparent)',
          borderBottom: '1px solid var(--studio-border)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Logo Mark (Clicks to Home) */}
          <button
            type="button"
            onClick={() => navigateToPage('home')}
            className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={site.brandName[lang]}
          >
            {site.logoUrl ? (
              <span
                className={
                  lightCanvas
                    ? 'inline-flex items-center'
                    : 'inline-flex items-center bg-white px-2.5 py-1 rounded-md'
                }
              >
                <img
                  src={site.logoUrl}
                  alt={site.brandName[lang]}
                  referrerPolicy="no-referrer"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </span>
            ) : (
              <span
                className="font-display text-lg font-bold tracking-tight"
                style={{ color: 'var(--studio-text)' }}
              >
                {site.brandName[lang]}
              </span>
            )}
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateToPage('company')}
              className="whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                color: activePage === 'company' ? 'var(--studio-accent)' : 'var(--studio-text)',
                fontWeight: activePage === 'company' ? 700 : 500,
              }}
            >
              {t.navCompany}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('solutions')}
              className="whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                color: activePage === 'solutions' ? 'var(--studio-accent)' : 'var(--studio-text)',
                fontWeight: activePage === 'solutions' ? 700 : 500,
              }}
            >
              {t.navSolutions}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('home', 'journal')}
              className="whitespace-nowrap shrink-0 transition-colors opacity-80 hover:opacity-100 cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
            >
              {t.navJournal}
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="whitespace-nowrap shrink-0 transition-colors opacity-80 hover:opacity-100 cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
            >
              {t.navContact}
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="whitespace-nowrap shrink-0 transition-colors font-semibold cursor-pointer"
              style={{ color: 'var(--studio-accent)' }}
            >
              {t.navAdmin}
            </button>
          </nav>

          {/* Zone 3: 1 primary action (KO / EN 1-click switch) + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--studio-surface)',
                border: '1px solid var(--studio-border)',
                borderRadius: 'var(--studio-radius)',
                color: 'var(--studio-text)',
              }}
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5" style={{ color: 'var(--studio-accent)' }} />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden px-6 py-4 space-y-2"
            style={{
              backgroundColor: 'var(--studio-surface)',
              borderTop: '1px solid var(--studio-border)',
            }}
          >
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="block w-full text-left py-2.5 text-sm font-medium cursor-pointer"
              style={{ color: activePage === 'home' ? 'var(--studio-accent)' : 'var(--studio-text)' }}
            >
              {isKo ? '홈' : 'Home'}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('company')}
              className="block w-full text-left py-2.5 text-sm font-medium cursor-pointer"
              style={{ color: activePage === 'company' ? 'var(--studio-accent)' : 'var(--studio-text)' }}
            >
              {t.navCompany}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('solutions')}
              className="block w-full text-left py-2.5 text-sm font-medium cursor-pointer"
              style={{ color: activePage === 'solutions' ? 'var(--studio-accent)' : 'var(--studio-text)' }}
            >
              {t.navSolutions}
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('home', 'journal')}
              className="block w-full text-left py-2.5 text-sm font-medium cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
            >
              {t.navJournal}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="block w-full text-left py-2.5 text-sm font-medium cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
            >
              {t.navContact}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="block w-full text-left py-2.5 text-sm font-semibold cursor-pointer"
              style={{ color: 'var(--studio-accent)' }}
            >
              {t.navAdmin}
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {activePage === 'company' && (
          <CompanyProfileView
            db={db}
            lang={lang}
            onNavigateSolutions={() => navigateToPage('solutions')}
            onScrollToContact={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
          />
        )}

        {activePage === 'solutions' && (
          <ProductSolutionsView
            db={db}
            lang={lang}
            onSelectWork={(item) => setActiveWork(item)}
            onScrollToContact={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
          />
        )}

        {activePage === 'home' && (
          <>
            {/* Hero Section */}
            <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-between py-2">
                  <div className="space-y-6">
                    <p
                      className="text-xs sm:text-sm font-semibold tracking-wide"
                      style={{ color: 'var(--studio-accent)' }}
                    >
                      {site.heroKicker[lang]}
                    </p>
                    <h1
                      className="studio-headline font-display font-bold tracking-tight leading-[1.15]"
                      style={{
                        fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)',
                        color: 'var(--studio-text)',
                      }}
                    >
                      {site.heroHeadline[lang]}
                    </h1>
                    <p
                      className="text-base sm:text-lg leading-relaxed max-w-xl"
                      style={{ color: 'var(--studio-muted)' }}
                    >
                      {site.heroSubheadline[lang]}
                    </p>
                  </div>

                  <div className="pt-10 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateToPage('solutions')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--studio-accent)',
                        color: 'var(--studio-accent-contrast)',
                        borderRadius: 'var(--studio-radius)',
                      }}
                    >
                      <span>{site.heroSecondaryCta[lang]}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToPage('company')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      style={{
                        color: 'var(--studio-text)',
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: 'var(--studio-radius)',
                      }}
                    >
                      <span>{t.navCompany}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div
                    className="relative w-full h-full min-h-[360px] overflow-hidden"
                    style={{
                      borderRadius: 'var(--studio-radius)',
                      border: '1px solid var(--studio-border)',
                      backgroundColor: 'var(--studio-surface)',
                    }}
                  >
                    <StudioImage
                      src={site.heroImage}
                      alt={site.brandName[lang]}
                      fallbackTitle={site.brandName[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Full-width 4-Column Metric Strip */}
              <div
                className="mt-14 pt-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
                style={{ borderTop: '1px solid var(--studio-border)' }}
              >
                {site.metrics.map((metric) => (
                  <div key={metric.id} className="space-y-1.5">
                    <div
                      className="font-display font-mono-tabular text-3xl sm:text-4xl font-bold tracking-tight"
                      style={{ color: 'var(--studio-accent)' }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-xs sm:text-sm font-medium" style={{ color: 'var(--studio-muted)' }}>
                      {metric.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Separated Pages Gateway: Company Introduction vs Product Solutions */}
            <section
              className="py-14"
              style={{
                borderTop: '1px solid var(--studio-border)',
                backgroundColor: 'var(--studio-surface)',
              }}
            >
              <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                  onClick={() => navigateToPage('company')}
                  className="p-7 sm:p-8 flex flex-col justify-between space-y-6 cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--studio-bg)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: 'var(--studio-radius)',
                  }}
                >
                  <div className="space-y-3">
                    <div
                      className="w-10 h-10 flex items-center justify-center"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--studio-accent) 14%, transparent)',
                        color: 'var(--studio-accent)',
                        borderRadius: '8px',
                      }}
                    >
                      <Building2 className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold" style={{ color: 'var(--studio-text)' }}>
                      {isKo ? '회사 소개서 (Company Profile)' : 'Company Introduction & Profile'}
                    </h2>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      {site.companySlogan[lang]} — {isKo ? '열정·전문성·혁신을 바탕으로 한 기업 철학, 비전·미션, 연혁(Since 2015), 글로벌 매출 성장 실적 및 인허가 컨설팅 역량을 확인하세요.' : 'Explore our philosophy, vision & mission since 2015, revenue milestones, and regulatory consulting capabilities.'}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: 'var(--studio-accent)' }}>
                    <span>{isKo ? '회사 소개서 페이지 열기' : 'Open Company Profile'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                <div
                  onClick={() => navigateToPage('solutions')}
                  className="p-7 sm:p-8 flex flex-col justify-between space-y-6 cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--studio-bg)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: 'var(--studio-radius)',
                  }}
                >
                  <div className="space-y-3">
                    <div
                      className="w-10 h-10 flex items-center justify-center"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--studio-accent) 14%, transparent)',
                        color: 'var(--studio-accent)',
                        borderRadius: '8px',
                      }}
                    >
                      <Layers className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold" style={{ color: 'var(--studio-text)' }}>
                      {isKo ? '6대 의료기기 제품 솔루션' : '6 Core Medical & Dental Solutions'}
                    </h2>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      {isKo
                        ? '임플란트 · 관련 부자재 · 3D CBCT 구강스캐너 · CAD/CAM & AI Digital SW · 구강센서 소독기 SAFE-D · 포터블 엑스레이 전체 사양을 확인하세요.'
                        : 'Implants & Surgical Kits · 3D CBCT & Intraoral Scanner · CAD/CAM & AI SW · SAFE-D Sensor Sterilizer · Portable X-Ray.'}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: 'var(--studio-accent)' }}>
                    <span>{isKo ? '제품 솔루션 페이지 열기' : 'Open Product Solutions'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Product Preview Grid */}
            <section
              id="works"
              className="py-20 lg:py-24"
              style={{
                borderTop: '1px solid var(--studio-border)',
                backgroundColor: 'var(--studio-bg)',
              }}
            >
              <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                  <div className="max-w-2xl space-y-3">
                    <h2
                      className="studio-headline font-display text-2xl sm:text-4xl font-bold tracking-tight"
                      style={{ color: 'var(--studio-text)' }}
                    >
                      {site.portfolioTitle[lang]}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      {site.portfolioSubtitle[lang]}
                    </p>
                  </div>

                  {/* Segmented Filter Control */}
                  <div
                    className="inline-flex flex-wrap items-center p-1 self-start lg:self-auto"
                    style={{
                      backgroundColor: 'var(--studio-surface)',
                      border: '1px solid var(--studio-border)',
                      borderRadius: 'var(--studio-radius)',
                    }}
                  >
                    {(['all', 'implant', 'digital', 'sterilization', 'xray'] as const).map((cat) => {
                      const active = workFilter === cat;
                      const label =
                        cat === 'all'
                          ? t.filterAll
                          : cat === 'implant'
                          ? t.filterImplant
                          : cat === 'digital'
                          ? t.filterDigital
                          : cat === 'sterilization'
                          ? t.filterSterilization
                          : t.filterXray;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setWorkFilter(cat)}
                          className="px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--studio-accent)' : 'transparent',
                            color: active ? 'var(--studio-accent-contrast)' : 'var(--studio-muted)',
                            borderRadius: 'calc(var(--studio-radius) - 4px)',
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredWorks.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setActiveWork(item)}
                      className="group cursor-pointer overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: 'var(--studio-radius)',
                      }}
                    >
                      <div>
                        <div className="aspect-[4/3] overflow-hidden">
                          <StudioImage
                            src={item.image}
                            alt={item.title[lang]}
                            fallbackTitle={item.client}
                            lightFrame={Boolean(item.imageBgLight)}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="p-6 space-y-2.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--studio-muted)' }}>
                            <span style={{ color: 'var(--studio-accent)' }}>{getCategoryLabel(item.category)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{item.year}</span>
                          </div>
                          <h3
                            className="font-display text-lg font-bold tracking-tight leading-snug break-words"
                            style={{ color: 'var(--studio-text)' }}
                          >
                            {item.title[lang]}
                          </h3>
                          <p
                            className="text-xs sm:text-sm leading-relaxed line-clamp-2 break-words"
                            style={{ color: 'var(--studio-muted)' }}
                          >
                            {item.summary[lang]}
                          </p>
                        </div>
                      </div>

                      <div
                        className="px-6 py-3.5 flex items-center justify-between gap-3 text-xs font-semibold"
                        style={{
                          borderTop: '1px solid var(--studio-border)',
                          backgroundColor: 'var(--studio-bg)',
                        }}
                      >
                        <span className="truncate" style={{ color: 'var(--studio-accent)' }}>
                          {item.outcome[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0" style={{ color: 'var(--studio-text)' }}>
                          {t.viewCaseStudy}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Regulatory Insights & News Section */}
            <section
              id="journal"
              className="py-20 lg:py-24"
              style={{
                borderTop: '1px solid var(--studio-border)',
                backgroundColor: 'var(--studio-surface)',
              }}
            >
              <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                  <div className="max-w-2xl space-y-3">
                    <h2
                      className="studio-headline font-display text-2xl sm:text-4xl font-bold tracking-tight"
                      style={{ color: 'var(--studio-text)' }}
                    >
                      {site.journalTitle[lang]}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      {site.journalSubtitle[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--studio-bg)',
                      border: '1px solid var(--studio-border)',
                      borderRadius: 'var(--studio-radius)',
                      color: 'var(--studio-text)',
                    }}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: 'var(--studio-accent)' }} />
                    <span>{isKo ? '게시글 작성 · 관리' : 'Manage Posts'}</span>
                  </button>
                </div>

                {publishedPosts.length === 0 ? (
                  <div
                    className="p-10 text-center text-sm"
                    style={{
                      backgroundColor: 'var(--studio-bg)',
                      border: '1px solid var(--studio-border)',
                      borderRadius: 'var(--studio-radius)',
                      color: 'var(--studio-muted)',
                    }}
                  >
                    {t.noPosts}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {publishedPosts.map((post) => (
                      <article
                        key={post.id}
                        onClick={() => setActivePost(post)}
                        className="group cursor-pointer flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1"
                        style={{
                          backgroundColor: 'var(--studio-bg)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: 'var(--studio-radius)',
                        }}
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <StudioImage
                            src={post.coverImage}
                            alt={post.title[lang]}
                            fallbackTitle={post.category[lang]}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2.5">
                            <div
                              className="flex flex-wrap items-center gap-2 text-xs font-medium"
                              style={{ color: 'var(--studio-muted)' }}
                            >
                              <span style={{ color: 'var(--studio-accent)' }}>{post.category[lang]}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono-tabular">{post.publishedAt}</span>
                              <span aria-hidden="true">·</span>
                              <span>{post.readTime[lang]}</span>
                            </div>
                            <h3
                              className="font-display text-lg font-bold leading-snug tracking-tight"
                              style={{ color: 'var(--studio-text)' }}
                            >
                              {post.title[lang]}
                            </h3>
                            <p
                              className="text-sm leading-relaxed line-clamp-3"
                              style={{ color: 'var(--studio-muted)' }}
                            >
                              {post.excerpt[lang]}
                            </p>
                          </div>
                          <div
                            className="pt-3 flex items-center justify-between text-xs font-semibold"
                            style={{
                              borderTop: '1px solid var(--studio-border)',
                              color: 'var(--studio-text)',
                            }}
                          >
                            <span style={{ color: 'var(--studio-muted)' }}>{post.author[lang]}</span>
                            <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                              {t.readArticle}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Shared Contact & Consultation Form Section */}
        <section
          id="contact"
          className="py-20 lg:py-24"
          style={{
            borderTop: '1px solid var(--studio-border)',
            backgroundColor: 'var(--studio-bg)',
          }}
        >
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <h2
                  className="studio-headline font-display text-2xl sm:text-4xl font-bold tracking-tight"
                  style={{ color: 'var(--studio-text)' }}
                >
                  {site.contactTitle[lang]}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                  {site.contactSubtitle[lang]}
                </p>

                <div
                  className="pt-6 space-y-3 text-sm"
                  style={{ borderTop: '1px solid var(--studio-border)' }}
                >
                  <div>
                    <span className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      Email
                    </span>
                    <a
                      href={`mailto:${site.contactEmail}`}
                      className="font-semibold hover:underline"
                      style={{ color: 'var(--studio-text)' }}
                    >
                      {site.contactEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  className="p-6 sm:p-8"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: 'var(--studio-radius)',
                  }}
                >
                  {formSubmitted ? (
                    <div className="py-8 space-y-4">
                      <div
                        className="w-10 h-10 flex items-center justify-center"
                        style={{
                          backgroundColor: 'color-mix(in srgb, var(--studio-accent) 16%, transparent)',
                          color: 'var(--studio-accent)',
                          borderRadius: 'var(--studio-radius)',
                        }}
                      >
                        <Check className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold" style={{ color: 'var(--studio-text)' }}>
                        {t.contactSuccessTitle}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                        {t.contactSuccessBody}
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="px-4 py-2 text-xs font-semibold cursor-pointer"
                        style={{
                          backgroundColor: 'var(--studio-bg)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: 'var(--studio-radius)',
                          color: 'var(--studio-text)',
                        }}
                      >
                        {t.contactNewInquiry}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {t.contactName} *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {t.contactEmail} *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {t.contactCompany}
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formCompany}
                            onChange={(e) => setFormCompany(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {t.contactService}
                          </label>
                          <select
                            name="serviceType"
                            value={formService}
                            onChange={(e) => setFormService(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          >
                            {t.serviceOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {t.contactBudget}
                          </label>
                          <select
                            name="budget"
                            value={formBudget}
                            onChange={(e) => setFormBudget(e.target.value)}
                            className="w-full px-3 py-2.5 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          >
                            {t.budgetOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                          {t.contactMessage} *
                        </label>
                        <textarea
                          name="message"
                          rows={4}
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm focus:outline-none resize-y"
                          style={{
                            backgroundColor: 'var(--studio-bg)',
                            border: '1px solid var(--studio-border)',
                            borderRadius: '8px',
                            color: 'var(--studio-text)',
                          }}
                        />
                      </div>

                      {formError && <p className="text-xs text-red-600">{formError}</p>}

                      <button
                        type="submit"
                        disabled={formSubmitting}
                        className="px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--studio-accent)',
                          color: 'var(--studio-accent-contrast)',
                          borderRadius: 'var(--studio-radius)',
                        }}
                      >
                        {formSubmitting ? t.contactSending : t.contactSubmit}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer
        className="py-12"
        style={{
          borderTop: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-surface)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            {site.logoUrl ? (
              <span
                className={
                  lightCanvas
                    ? 'inline-flex items-center'
                    : 'inline-flex items-center bg-white px-2.5 py-1 rounded-md'
                }
              >
                <img
                  src={site.logoUrl}
                  alt={site.brandName[lang]}
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
              </span>
            ) : (
              <div className="font-display text-base font-bold" style={{ color: 'var(--studio-text)' }}>
                {site.brandName[lang]}
              </div>
            )}
            <p className="text-xs max-w-md" style={{ color: 'var(--studio-muted)' }}>
              {site.footerTagline[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs" style={{ color: 'var(--studio-muted)' }}>
            <button type="button" onClick={() => navigateToPage('company')} className="hover:underline cursor-pointer">
              {t.navCompany}
            </button>
            <button type="button" onClick={() => navigateToPage('solutions')} className="hover:underline cursor-pointer">
              {t.navSolutions}
            </button>
            <button type="button" onClick={() => navigateToPage('home', 'journal')} className="hover:underline cursor-pointer">
              {t.navJournal}
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="font-semibold hover:underline cursor-pointer"
              style={{ color: 'var(--studio-accent)' }}
            >
              {t.footerAdmin}
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="hover:underline cursor-pointer"
              style={{ color: 'var(--studio-text)' }}
            >
              {t.langSwitchLabel}
            </button>
            <span>© 2026 {site.brandName[lang]}. {t.footerRights}</span>
          </div>
        </div>
      </footer>

      {/* Device / Solution Detail Modal */}
      {activeWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm"
          onClick={() => setActiveWork(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            style={{
              backgroundColor: 'var(--studio-bg)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: '1px solid var(--studio-border)' }}
            >
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--studio-muted)' }}>
                <span>{activeWork.client}</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: 'var(--studio-accent)' }}>{getCategoryLabel(activeWork.category)}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{activeWork.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                className="p-2 cursor-pointer"
                style={{ color: 'var(--studio-text)' }}
                aria-label={t.closeLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full overflow-hidden">
              <StudioImage
                src={activeWork.image}
                alt={activeWork.title[lang]}
                lightFrame={Boolean(activeWork.imageBgLight)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--studio-text)' }}>
                {activeWork.title[lang]}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {activeWork.summary[lang]}
              </p>
              {activeWork.specs && (
                <div
                  className="p-4 text-xs font-mono-tabular leading-relaxed"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: '8px',
                    color: 'var(--studio-text)',
                  }}
                >
                  <div className="font-sans font-semibold mb-1" style={{ color: 'var(--studio-muted)' }}>
                    {t.specsLabel}
                  </div>
                  {activeWork.specs[lang]}
                </div>
              )}
              <div
                className="pt-4 text-sm font-semibold"
                style={{ borderTop: '1px solid var(--studio-border)' }}
              >
                <span className="mr-2" style={{ color: 'var(--studio-muted)' }}>
                  {t.outcomeLabel}:
                </span>
                <span style={{ color: 'var(--studio-accent)' }}>{activeWork.outcome[lang]}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Insights Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            style={{
              backgroundColor: 'var(--studio-bg)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: '1px solid var(--studio-border)' }}
            >
              <div className="flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--studio-muted)' }}>
                <span style={{ color: 'var(--studio-accent)' }}>{activePost.category[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{activePost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="p-2 cursor-pointer"
                style={{ color: 'var(--studio-text)' }}
                aria-label={t.closeLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/9] w-full overflow-hidden">
              <StudioImage
                src={activePost.coverImage}
                alt={activePost.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <article className="p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight" style={{ color: 'var(--studio-text)' }}>
                {activePost.title[lang]}
              </h3>
              <p className="text-xs font-medium" style={{ color: 'var(--studio-muted)' }}>
                {activePost.author[lang]}
              </p>
              <div
                className="pt-4 space-y-4 text-sm sm:text-base leading-relaxed whitespace-pre-line"
                style={{
                  borderTop: '1px solid var(--studio-border)',
                  color: 'var(--studio-text)',
                }}
              >
                {activePost.content[lang]}
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
};
