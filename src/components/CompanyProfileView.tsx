import React from 'react';
import { ArrowRight, Download, ShieldCheck, Target, Users } from 'lucide-react';
import { Language, StudioDatabase } from '../types/studio';
import { isLightBackground } from '../utils/themeUtils';

interface CompanyProfileViewProps {
  db: StudioDatabase;
  lang: Language;
  onNavigateSolutions: () => void;
  onScrollToContact: () => void;
}

export const CompanyProfileView: React.FC<CompanyProfileViewProps> = ({
  db,
  lang,
  onNavigateSolutions,
  onScrollToContact,
}) => {
  const { site, theme } = db;
  const isKo = lang === 'ko';
  const lightCanvas = isLightBackground(theme.bgColor);
  const maxRevenue = Math.max(...site.companyRevenueSeries.map((r) => r.amountUsdK), 1400);

  return (
    <div className="space-y-0">
      {/* 1. Company Identity Hero */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wide" style={{ color: 'var(--studio-accent)' }}>
              {isKo ? '회사 소개서 · COMPANY PROFILE' : 'COMPANY PROFILE · IDENTITY'}
            </p>
            <h1
              className="studio-headline font-display font-bold tracking-tight leading-[1.15]"
              style={{
                fontSize: 'clamp(2.1rem, 3.5vw, 3.2rem)',
                color: 'var(--studio-text)',
              }}
            >
              {site.companySlogan[lang]}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
              {site.companyIdentityBody[lang]}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onNavigateSolutions}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--studio-accent)',
                  color: 'var(--studio-accent-contrast)',
                  borderRadius: 'var(--studio-radius)',
                }}
              >
                <span>{isKo ? '주요 제품 솔루션 보기' : 'Explore Product Solutions'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={site.companyPdfUrl}
                download="Healtechmed_Company_Introduction.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: 'var(--studio-radius)',
                  color: 'var(--studio-text)',
                }}
              >
                <Download className="w-4 h-4" style={{ color: 'var(--studio-accent)' }} />
                <span>{isKo ? '회사소개서 원본 PDF 받기' : 'Download Official PDF'}</span>
              </a>
            </div>
          </div>

          {/* Right: Company Identity Lockup & 3 Pillars */}
          <div
            className="lg:col-span-5 p-7 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--studio-surface)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
          >
            <div
              className={`p-5 flex items-center justify-center ${lightCanvas ? 'bg-white' : 'bg-white'}`}
              style={{
                borderRadius: '8px',
                border: '1px solid var(--studio-border)',
              }}
            >
              <img
                src={site.logoUrl}
                alt={site.brandName[lang]}
                referrerPolicy="no-referrer"
                className="h-16 w-auto object-contain"
              />
            </div>

            <div className="space-y-3 pt-2" style={{ borderTop: '1px solid var(--studio-border)' }}>
              <div className="text-xs font-semibold" style={{ color: 'var(--studio-accent)' }}>
                {isKo ? '3대 핵심 경영 가치 · THREE PILLARS' : 'THREE BUSINESS PILLARS'}
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { en: 'Passion', ko: '열정' },
                  { en: 'Specialty', ko: '전문성' },
                  { en: 'Innovation', ko: '혁신' },
                ].map((pillar) => (
                  <div
                    key={pillar.en}
                    className="py-3 px-2"
                    style={{
                      backgroundColor: 'var(--studio-bg)',
                      border: '1px solid var(--studio-border)',
                      borderRadius: '8px',
                    }}
                  >
                    <div className="font-display text-sm font-bold" style={{ color: 'var(--studio-text)' }}>
                      {isKo ? pillar.ko : pillar.en}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? pillar.en : pillar.ko}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value & Philosophy (Customers · Patients · Partners) */}
      <section
        className="py-16 lg:py-20"
        style={{
          borderTop: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-surface)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2
              className="studio-headline font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--studio-text)' }}
            >
              {isKo ? '기업 철학 및 핵심 가치' : 'Value & Philosophy'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
              {site.companyPhilosophy[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Users className="w-5 h-5" />,
                titleKo: '고객을 위한 헬스케어 기술',
                titleEn: 'Healthcare technology for our customers',
                descKo: '병·의원과 의료진이 진료 본연에 집중할 수 있도록 신뢰도 높은 장비와 신속한 기술 지원을 제공합니다.',
                descEn: 'Equipping clinicians and clinics with dependable devices and responsive engineering support.',
              },
              {
                icon: <ShieldCheck className="w-5 h-5" />,
                titleKo: '환자를 위한 2차 감염 예방',
                titleEn: 'Healthcare technology for the patients',
                descKo: '모든 제품이 사람의 건강을 지킨다는 원칙으로 체어사이드 2차 감염 사각지대를 원천 차단합니다.',
                descEn: 'Every product safeguards patient health by eliminating secondary infection blind spots.',
              },
              {
                icon: <Target className="w-5 h-5" />,
                titleKo: '파트너와 함께하는 글로벌 성장',
                titleEn: 'Healthcare technology for our partners',
                descKo: '전 세계 유통 파트너와 제조사가 각 시장에서 최고 성과를 내도록 인허가와 마케팅 자원을 지원합니다.',
                descEn: 'Providing global distributors and OEM partners the regulatory and commercial tools to lead.',
              },
            ].map((val) => (
              <div
                key={val.titleEn}
                className="p-6 sm:p-7 space-y-3"
                style={{
                  backgroundColor: 'var(--studio-bg)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: 'var(--studio-radius)',
                }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--studio-accent) 14%, transparent)',
                    color: 'var(--studio-accent)',
                    borderRadius: '8px',
                  }}
                >
                  {val.icon}
                </div>
                <h3 className="font-display text-lg font-bold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? val.titleKo : val.titleEn}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                  {isKo ? val.descKo : val.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vision, Mission, History & Revenue Growth */}
      <section
        className="py-16 lg:py-20"
        style={{
          borderTop: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-bg)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Vision, Mission & Pioneer History */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2.5">
              <h3 className="font-display text-xl font-bold" style={{ color: 'var(--studio-text)' }}>
                {isKo ? '비전 (Our Vision)' : 'Our Vision'}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {site.companyVision[lang]}
              </p>
            </div>

            <div className="space-y-2.5 pt-6" style={{ borderTop: '1px solid var(--studio-border)' }}>
              <h3 className="font-display text-xl font-bold" style={{ color: 'var(--studio-text)' }}>
                {isKo ? '미션 (Our Mission)' : 'Our Mission'}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {site.companyMission[lang]}
              </p>
            </div>

            <div className="space-y-2.5 pt-6" style={{ borderTop: '1px solid var(--studio-border)' }}>
              <h3 className="font-display text-xl font-bold" style={{ color: 'var(--studio-text)' }}>
                {isKo ? '연혁 및 개척 정신 (Since 2015)' : 'The Pioneer — History Since 2015'}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {site.companyHistory[lang]}
              </p>
            </div>
          </div>

          {/* Right: Sales Revenue Overview Chart (from PPT page 6) */}
          <div
            className="lg:col-span-6 p-7 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--studio-surface)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '글로벌 매출 성장 추이' : 'Global Sales Revenue Growth'}
                </h3>
                <p className="text-xs font-mono-tabular mt-1" style={{ color: 'var(--studio-muted)' }}>
                  in 1,000 USD (2017–2020 Milestone)
                </p>
              </div>
              <span className="font-mono-tabular text-lg font-bold" style={{ color: 'var(--studio-accent)' }}>
                USD 1.4M
              </span>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
              {site.companyRevenueSummary[lang]}
            </p>

            {/* Clean Architectural Bar Visualization */}
            <div className="pt-4 space-y-4">
              {site.companyRevenueSeries.map((point, index) => {
                const widthPct = Math.max(12, Math.round((point.amountUsdK / maxRevenue) * 100));
                const isLatest = index === site.companyRevenueSeries.length - 1;
                return (
                  <div key={point.year} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono-tabular">
                      <span className="font-semibold" style={{ color: 'var(--studio-text)' }}>
                        {point.year}
                      </span>
                      <span
                        className="font-bold"
                        style={{ color: isLatest ? 'var(--studio-accent)' : 'var(--studio-muted)' }}
                      >
                        {point.label} ({point.amountUsdK.toLocaleString()}K USD)
                      </span>
                    </div>
                    <div
                      className="w-full h-3 overflow-hidden"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '999px',
                      }}
                    >
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: isLatest ? 'var(--studio-accent)' : '#94A3B8',
                          borderRadius: '999px',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Consulting & Trade Services */}
      <section
        className="py-16 lg:py-20"
        style={{
          borderTop: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-surface)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <h2
                className="studio-headline font-display text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: 'var(--studio-text)' }}
              >
                {site.servicesTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {site.servicesSubtitle[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToContact}
              className="px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              style={{
                backgroundColor: 'var(--studio-accent)',
                color: 'var(--studio-accent-contrast)',
                borderRadius: 'var(--studio-radius)',
              }}
            >
              {isKo ? '수출입 · 인허가 상담 신청' : 'Request Advisory'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {site.services.map((srv) => (
              <div
                key={srv.id}
                className="p-6 sm:p-7 flex flex-col justify-between space-y-5"
                style={{
                  backgroundColor: 'var(--studio-bg)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: 'var(--studio-radius)',
                }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono-tabular text-sm font-bold" style={{ color: 'var(--studio-accent)' }}>
                      {srv.index}
                    </span>
                    <span className="text-xs font-mono-tabular" style={{ color: 'var(--studio-muted)' }}>
                      {srv.turnaround[lang]}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold" style={{ color: 'var(--studio-text)' }}>
                    {srv.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                    {srv.description[lang]}
                  </p>
                </div>
                <div
                  className="pt-3 text-xs"
                  style={{ borderTop: '1px solid var(--studio-border)', color: 'var(--studio-text)' }}
                >
                  <span className="mr-2 font-medium" style={{ color: 'var(--studio-muted)' }}>
                    {isKo ? '지원 범위:' : 'Scope:'}
                  </span>
                  {srv.deliverable[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
