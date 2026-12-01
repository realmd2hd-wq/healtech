import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ShieldAlert, Sparkles } from 'lucide-react';
import { Language, PortfolioCategory, PortfolioItem, StudioDatabase } from '../types/studio';
import { StudioImage } from './StudioImage';

interface ProductSolutionsViewProps {
  db: StudioDatabase;
  lang: Language;
  onSelectWork: (item: PortfolioItem) => void;
  onScrollToContact: () => void;
}

export const ProductSolutionsView: React.FC<ProductSolutionsViewProps> = ({
  db,
  lang,
  onSelectWork,
  onScrollToContact,
}) => {
  const isKo = lang === 'ko';
  const [filter, setFilter] = useState<'all' | PortfolioCategory>('all');

  const filteredItems = useMemo(() => {
    if (filter === 'all') return db.portfolio;
    return db.portfolio.filter((item) => item.category === filter);
  }, [db.portfolio, filter]);

  const getCatLabel = (cat: PortfolioCategory) => {
    switch (cat) {
      case 'implant':
        return isKo ? '임플란트 · 부자재' : 'Implants & Accessories';
      case 'digital':
        return isKo ? '디지털 CBCT · CAD/CAM · AI' : '3D CBCT & CAD/CAM AI';
      case 'sterilization':
        return isKo ? '구강센서 소독기 SAFE-D' : 'SAFE-D Sensor Sterilizer';
      case 'xray':
        return isKo ? '포터블 엑스레이' : 'Portable X-Ray';
    }
  };

  return (
    <div className="space-y-0">
      {/* 1. Solutions Header & Category Filters */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wide" style={{ color: 'var(--studio-accent)' }}>
              {isKo ? '제품 솔루션 · MEDICAL & DENTAL SOLUTIONS' : 'MEDICAL & DENTAL PRODUCT SOLUTIONS'}
            </p>
            <h1
              className="studio-headline font-display font-bold tracking-tight leading-[1.15]"
              style={{
                fontSize: 'clamp(2.1rem, 3.4vw, 3.1rem)',
                color: 'var(--studio-text)',
              }}
            >
              {db.site.portfolioTitle[lang]}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
              {db.site.portfolioSubtitle[lang]}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center p-1 self-start lg:self-auto"
            style={{
              backgroundColor: 'var(--studio-surface)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
          >
            {(['all', 'implant', 'digital', 'sterilization', 'xray'] as const).map((cat) => {
              const active = filter === cat;
              const label =
                cat === 'all'
                  ? isKo
                    ? '전체 (6대 품목)'
                    : 'All Solutions'
                  : getCatLabel(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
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

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectWork(item)}
              className="group cursor-pointer overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--studio-surface)',
                border: '1px solid var(--studio-border)',
                borderRadius: 'var(--studio-radius)',
              }}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden">
                  <StudioImage
                    src={item.image}
                    alt={item.title[lang]}
                    fallbackTitle={item.client}
                    lightFrame={Boolean(item.imageBgLight)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--studio-muted)' }}>
                    <span>{item.client}</span>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: 'var(--studio-accent)' }}>{getCatLabel(item.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.year}</span>
                  </div>
                  <h2
                    className="font-display text-lg sm:text-xl font-bold tracking-tight leading-snug break-words"
                    style={{ color: 'var(--studio-text)' }}
                  >
                    {item.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed break-words" style={{ color: 'var(--studio-muted)' }}>
                    {item.summary[lang]}
                  </p>
                  {item.specs && (
                    <div
                      className="mt-2 p-3.5 text-xs font-mono-tabular leading-relaxed break-words"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    >
                      {item.specs[lang]}
                    </div>
                  )}
                </div>
              </div>

              <div
                className="px-6 sm:px-7 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-xs font-semibold"
                style={{
                  borderTop: '1px solid var(--studio-border)',
                  backgroundColor: 'var(--studio-bg)',
                }}
              >
                <span className="min-w-0 break-words" style={{ color: 'var(--studio-accent)' }}>
                  {item.outcome[lang]}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '상세 스펙 보기' : 'Specifications'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. SAFE-D Deep Technical Spotlight (From PPT Pages 10-19) */}
      <section
        className="py-16 lg:py-20"
        style={{
          borderTop: '1px solid var(--studio-border)',
          backgroundColor: 'var(--studio-surface)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold tracking-wide" style={{ color: 'var(--studio-accent)' }}>
                {isKo ? '구강센서 2차 감염 예방 솔루션 · SAFE-D TECHNICAL BRIEF' : 'FLAGSHIP INFECTION CONTROL · SAFE-D'}
              </p>
              <h2
                className="studio-headline font-display text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: 'var(--studio-text)' }}
              >
                {isKo
                  ? '왜 모든 치과에 구강센서 전문 소독기 SAFE-D가 필요한가'
                  : 'SAFE-D: Eliminating the Intraoral Sensor Infection Blind Spot'}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {isKo
                  ? 'CDC 지침과 센서 제조사는 환자 간 중간 수준 소독을 권고하지만, 전자 장비인 구강센서는 오토클레이브 멸균이 불가능하며 0.08mm 위생 슬리브는 22%~58%의 미세 천공률을 보입니다.'
                  : 'Electronic intraoral sensors cannot be autoclaved, and clinical studies confirm 0.08mm protective sleeves suffer 22%–58% perforation rates—leaving clinics exposed to cross-infection unless active UV-C sterilization is used between every patient.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onScrollToContact}
              className="px-5 py-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
              style={{
                backgroundColor: 'var(--studio-accent)',
                color: 'var(--studio-accent-contrast)',
                borderRadius: 'var(--studio-radius)',
              }}
            >
              {isKo ? 'SAFE-D 데모 · 견적 문의' : 'Request SAFE-D Quote'}
            </button>
          </div>

          {/* AS-IS vs TO-BE + Specifications Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* AS-IS vs TO-BE */}
            <div
              className="lg:col-span-7 p-6 sm:p-8 space-y-6"
              style={{
                backgroundColor: 'var(--studio-bg)',
                border: '1px solid var(--studio-border)',
                borderRadius: 'var(--studio-radius)',
              }}
            >
              <h3 className="font-display text-lg font-bold" style={{ color: 'var(--studio-text)' }}>
                {isKo ? '기존 방식(AS-IS) vs SAFE-D 도입 후(TO-BE)' : 'Workflow Comparison: AS-IS vs. SAFE-D (TO-BE)'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{isKo ? 'AS-IS (기존 수동 소독)' : 'AS-IS (Manual Process)'}</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm" style={{ color: 'var(--studio-muted)' }}>
                    <li>• {isKo ? '액체 소독제 사용으로 시간 낭비 및 빈번한 소독 불가' : 'Time-consuming liquid wiping; hard to repeat per patient'}</li>
                    <li>• {isKo ? '위생 슬리브 장착 과정에서의 손 접촉 2차 오염 위험' : 'High risk of glove/hand re-contamination when sheathing sleeve'}</li>
                    <li>• {isKo ? '수동 세척·건조 중 센서 낙하로 인한 고가 센서 파손 위험' : 'Risk of dropping & damaging expensive sensor during handling'}</li>
                    <li>• {isKo ? '매 촬영 시 PC USB 케이블 탈부착의 번거로움' : 'Inconvenient repeated USB connection to chairside PC'}</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--studio-accent)' }}>
                    <Sparkles className="w-4 h-4" />
                    <span>{isKo ? 'TO-BE (SAFE-D 자동화)' : 'TO-BE (With SAFE-D)'}</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm" style={{ color: 'var(--studio-text)' }}>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--studio-accent)' }} />
                      <span>{isKo ? '253.7nm UV-C 자동 살균 및 센서·케이블 동시 소독' : 'Automatic 253.7nm UV-C disinfection of sensor & cable'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--studio-accent)' }} />
                      <span>{isKo ? '특허 비접촉 슬리브 홀더로 한 손 1초 위생 장착' : 'Patented hands-free sleeve holder prevents re-contamination'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--studio-accent)' }} />
                      <span>{isKo ? '내장 USB 허브로 PC 상시 연결 (탈부착 불필요)' : 'Built-in USB hub keeps sensor pre-connected to PC'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--studio-accent)' }} />
                      <span>{isKo ? 'X-ray 대기 환자에게 살균 진행 음성 안내 (병원 신뢰도 향상)' : 'Direct patient voice guidance during X-ray wait time'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Specs Table */}
            <div
              className="lg:col-span-5 p-6 sm:p-8 space-y-4"
              style={{
                backgroundColor: 'var(--studio-bg)',
                border: '1px solid var(--studio-border)',
                borderRadius: 'var(--studio-radius)',
              }}
            >
              <h3 className="font-display text-lg font-bold" style={{ color: 'var(--studio-text)' }}>
                {isKo ? 'SAFE-D 제품 제원 (Specifications)' : 'SAFE-D Technical Specifications'}
              </h3>
              <dl className="divide-y text-xs sm:text-sm" style={{ borderColor: 'var(--studio-border)' }}>
                {[
                  { k: isKo ? '모델명' : 'Model', v: 'SAFE-D' },
                  { k: isKo ? '외형 규격' : 'Dimension', v: 'W145 × D150 × H300 mm' },
                  { k: isKo ? '챔버 용량' : 'Volume', v: '1.2 L (Chairside Compact)' },
                  { k: isKo ? '정격 전원' : 'Input Power', v: 'AC 220V, 50/60Hz' },
                  { k: isKo ? 'UV-C 램프' : 'UV-C Lamp', v: '253.7nm UV-C · 4W (6,000h)' },
                  { k: isKo ? '연결 포트' : 'USB Interface', v: '1× HUB Port · 2× USB Ports' },
                  { k: isKo ? '부가 기능' : 'Features', v: isKo ? '타이머, 자동시작, 볼륨·음성안내, 스마트 센서·슬리브 홀더' : 'Auto-start timer, voice guidance, smart sensor & sleeve holder' },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                    style={{ borderBottom: '1px solid var(--studio-border)' }}
                  >
                    <dt className="font-medium shrink-0" style={{ color: 'var(--studio-muted)' }}>
                      {row.k}
                    </dt>
                    <dd className="font-mono-tabular text-right font-semibold min-w-0 break-words" style={{ color: 'var(--studio-text)' }}>
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 3-Way Comparison Table (UV Cabinet vs Autoclave vs SAFE-D) */}
          <div
            className="overflow-x-auto"
            style={{
              backgroundColor: 'var(--studio-bg)',
              border: '1px solid var(--studio-border)',
              borderRadius: 'var(--studio-radius)',
            }}
          >
            <table className="w-full min-w-[680px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--studio-border)', backgroundColor: 'var(--studio-surface)' }}>
                  <th className="py-3.5 px-5 font-semibold" style={{ color: 'var(--studio-muted)' }}>
                    {isKo ? '비교 항목' : 'Comparison'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold" style={{ color: 'var(--studio-text)' }}>
                    {isKo ? '일반 UV 소독장 (UV Cabinet)' : 'Standard UV Cabinet'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold" style={{ color: 'var(--studio-text)' }}>
                    {isKo ? '고압증기 멸균기 (Autoclave)' : 'Autoclave'}
                  </th>
                  <th className="py-3.5 px-5 font-bold" style={{ color: 'var(--studio-accent)' }}>
                    Healtechmed SAFE-D
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--studio-border)' }}>
                <tr>
                  <td className="py-4 px-5 font-medium" style={{ color: 'var(--studio-muted)' }}>
                    {isKo ? '장점 / 기능' : 'Advantage'}
                  </td>
                  <td className="py-4 px-5" style={{ color: 'var(--studio-text)' }}>
                    {isKo ? '멸균 완료 기구의 단순 보관 및 2차 오염 방지 목적' : 'Designed for storing already-sterilized instruments'}
                  </td>
                  <td className="py-4 px-5" style={{ color: 'var(--studio-text)' }}>
                    {isKo ? '고온·고압을 통한 금속 기구 멸균 가능' : 'High-pressure thermal sterilization for metal tools'}
                  </td>
                  <td className="py-4 px-5 font-medium" style={{ color: 'var(--studio-text)' }}>
                    {isKo
                      ? '체어사이드 거치 + UV-C 즉시 살균 + USB 허브 상시 연결 + 환자 음성 안내'
                      : 'Chairside mount + active UV-C sterilization + USB hub + patient voice guidance'}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-medium" style={{ color: 'var(--studio-muted)' }}>
                    {isKo ? '구강센서 적용 한계' : 'Sensor Compatibility'}
                  </td>
                  <td className="py-4 px-5" style={{ color: 'var(--studio-muted)' }}>
                    {isKo ? '부피가 커서 체어사이드 배치 불가, 케이블 연결 상태 소독 어려움' : 'Too bulky for chairside placement; mainly passive storage'}
                  </td>
                  <td className="py-4 px-5 text-red-600 font-medium">
                    {isKo ? '구강센서·구강카메라 등 전자제품 멸균 불가능 (파손)' : 'Cannot sterilize electronic intraoral sensors or cameras'}
                  </td>
                  <td className="py-4 px-5 font-semibold" style={{ color: 'var(--studio-accent)' }}>
                    {isKo ? '전자 센서 손상 없이 전 브랜드 구강센서 안전 소독 가능' : '100% safe for all electronic intraoral sensors & brands'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
