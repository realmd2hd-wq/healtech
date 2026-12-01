import { StudioDatabase, ThemePresetId, ThemeSettings } from '../types/studio';

export const HEALTECHMED_LOGO_PATH = '/assets/aistudio/healtechmed_logo_out__EN_e2c7135e.jpg';
export const HEALTECHMED_COMPANY_PDF_PATH = '/assets/aistudio/Company_Introduction._ppt_543e85df.pdf';

export const STUDIO_MEDIA_GALLERY = [
  {
    label: 'Healtechmed Official Logo',
    url: HEALTECHMED_LOGO_PATH,
  },
  {
    label: 'Hero Clinical Ecosystem',
    url: 'svg:hero-clinical',
  },
  {
    label: 'SAFE-D Oral Sensor Sterilizer',
    url: 'svg:safe-d-sterilizer',
  },
  {
    label: 'Dental Implant Fixture System',
    url: 'svg:dental-implant',
  },
  {
    label: 'Implant Surgical Kits & Accessories',
    url: 'svg:implant-accessories',
  },
  {
    label: '3D Dental CBCT & Scanner Suite',
    url: 'svg:dental-cbct',
  },
  {
    label: '5-Axis CAD/CAM & AI Digital SW',
    url: 'svg:cad-cam-ai',
  },
  {
    label: 'Portable Dental & Medical X-Ray',
    url: 'svg:portable-xray',
  },
];

export const THEME_PRESETS: Record<ThemePresetId, { nameKo: string; nameEn: string; settings: ThemeSettings }> = {
  'healtech-white-orange': {
    nameKo: '힐텍메드 화이트 & 오렌지 (기본)',
    nameEn: 'Healtechmed White & Orange (Default)',
    settings: {
      presetId: 'healtech-white-orange',
      bgColor: '#FFFFFF',
      surfaceColor: '#F8FAFC',
      surfaceElevatedColor: '#F1F5F9',
      borderColor: '#E2E8F0',
      textColor: '#1E293B',
      mutedTextColor: '#64748B',
      accentColor: '#EA580C',
      accentHoverColor: '#C2410C',
      displayFont: 'Plus Jakarta Sans',
      bodyFont: 'Plus Jakarta Sans',
      radiusStyle: 'refined',
    },
  },
  'warm-ivory-amber': {
    nameKo: '웜 아이보리 & 클리니컬 앰버',
    nameEn: 'Warm Ivory & Clinical Amber',
    settings: {
      presetId: 'warm-ivory-amber',
      bgColor: '#FFFDF9',
      surfaceColor: '#FFF7ED',
      surfaceElevatedColor: '#FFEDD5',
      borderColor: '#FED7AA',
      textColor: '#292524',
      mutedTextColor: '#78716C',
      accentColor: '#D97706',
      accentHoverColor: '#B45309',
      displayFont: 'Outfit',
      bodyFont: 'Noto Sans KR',
      radiusStyle: 'refined',
    },
  },
  'clinical-slate-orange': {
    nameKo: '클리니컬 그레이 & 버밀리온 오렌지',
    nameEn: 'Clinical Slate & Vermilion Orange',
    settings: {
      presetId: 'clinical-slate-orange',
      bgColor: '#F8FAFC',
      surfaceColor: '#FFFFFF',
      surfaceElevatedColor: '#F1F5F9',
      borderColor: '#CBD5E1',
      textColor: '#0F172A',
      mutedTextColor: '#475569',
      accentColor: '#EA580C',
      accentHoverColor: '#9A3412',
      displayFont: 'Outfit',
      bodyFont: 'DM Sans',
      radiusStyle: 'sharp',
    },
  },
  'obsidian-orange-dark': {
    nameKo: '다크 옵시디언 & 시그니처 오렌지',
    nameEn: 'Dark Obsidian & Signature Orange',
    settings: {
      presetId: 'obsidian-orange-dark',
      bgColor: '#09090B',
      surfaceColor: '#121216',
      surfaceElevatedColor: '#1A1A20',
      borderColor: '#27272A',
      textColor: '#F4F4F5',
      mutedTextColor: '#A1A1AA',
      accentColor: '#F97316',
      accentHoverColor: '#EA580C',
      displayFont: 'Outfit',
      bodyFont: 'Plus Jakarta Sans',
      radiusStyle: 'refined',
    },
  },
};

export const DEFAULT_STUDIO_DATA: StudioDatabase = {
  theme: THEME_PRESETS['healtech-white-orange'].settings,
  site: {
    brandName: {
      ko: '(주) 힐텍메드',
      en: 'Healtechmed Co., Ltd.',
    },
    logoUrl: HEALTECHMED_LOGO_PATH,
    companySlogan: {
      ko: '2차 감염 예방을 선도하는 글로벌 메디칼 · 치과 전문 기업',
      en: "World's Best Prevention of Secondary Infection",
    },
    companyIdentityBody: {
      ko: '(주)힐텍메드는 첨단 기술과 철저한 품질 관리, 그리고 메디칼·치과 임상의 기본에 대한 깊은 이해를 바탕으로 2차 감염 예방 분야를 선도합니다. 열정(Passion), 전문성(Specialty), 혁신(Innovation)의 세 가지 핵심 기둥 아래 고객·환자·파트너 모두를 위한 더 나은 의료 환경을 만듭니다.',
      en: 'Healtechmed leads global secondary infection prevention through cutting-edge technology, comprehensive quality control, and deep medical & dental clinical insight. Guided by Passion, Specialty, and Innovation, we build safer clinical environments for our customers, patients, and partners.',
    },
    companyPhilosophy: {
      ko: '우리의 재능과 기술을 바탕으로 더 나은 의료 환경을 만드는 최상의 제품과 서비스를 제공합니다. 모든 제품이 사람의 건강을 지킨다는 신념으로 파트너가 최고 역량을 발휘하도록 지원합니다.',
      en: 'We devote our talent and technology to creating superior products and services that contribute to a better medical environment—giving our partners the resources they need so every solution cares for human health.',
    },
    companyVision: {
      ko: '오늘의 기술 혁신으로 내일의 의료 안전 과제를 해결하고, 새로운 시장을 개척하여 전 세계인의 삶을 풍요롭게 만드는 신뢰받는 글로벌 마켓 리더.',
      en: 'To lead global prevention of secondary infection through continuous technological innovation, creating new markets and enriching lives as a trusted market leader.',
    },
    companyMission: {
      ko: '2차 감염 예방 특화 전문 기업으로서 도전을 기회로 바꾸며, 시장을 선도하는 창의적 제품과 임상 컨설팅 서비스를 지속적으로 선보입니다.',
      en: 'Guided by our mission as a specialized secondary-infection prevention enterprise, our dedicated people embrace every challenge to deliver market-leading products and services.',
    },
    companyHistory: {
      ko: '2015년 설립 이후 구강센서 전문 소독기(SAFE-D)를 중심으로 2차 감염 예방 시장을 개척해 왔으며, 현재는 임플란트·부자재, 3D 디지털 CBCT·구강스캐너, CAD/CAM·AI SW, 포터블 엑스레이까지 아우르는 메디칼·치과 종합 수출입 및 컨설팅 전문 기업으로 도약했습니다.',
      en: 'Leading secondary infection prevention since 2015 with our pioneering SAFE-D dental sensor sterilizer, Healtechmed has expanded into a full-spectrum medical & dental import/export and regulatory consulting enterprise covering implants, 3D CBCT, CAD/CAM AI systems, and portable X-ray solutions.',
    },
    companyRevenueSummary: {
      ko: '글로벌 선진 시장의 지속적인 호응에 힘입어 2017년 이후 가파른 성장을 이어갔으며, 2020년 매출 USD 1.4 Million(약 140만 달러)을 돌파하며 글로벌 표준 입지를 확고히 했습니다.',
      en: 'Driven by strong adoption across advanced medical markets, Healtechmed achieved record-breaking annual sales of USD 1.4 million in 2020, establishing our infection prevention technology as a global benchmark.',
    },
    companyRevenueSeries: [
      { year: '2017', amountUsdK: 260, label: '$260K' },
      { year: '2018', amountUsdK: 660, label: '$660K' },
      { year: '2019', amountUsdK: 940, label: '$940K' },
      { year: '2020', amountUsdK: 1400, label: '$1.4M' },
    ],
    companyPdfUrl: HEALTECHMED_COMPANY_PDF_PATH,
    heroKicker: {
      ko: "World's Best Prevention of Secondary Infection · 메디칼·치과 의료기기 수출입 및 컨설팅",
      en: "World's Best Prevention of Secondary Infection · Medical & Dental Import/Export",
    },
    heroHeadline: {
      ko: '2차 감염 예방 기술부터 첨단 디지털 치과·메디칼 장비까지, 글로벌 임상 기준을 제시합니다.',
      en: 'From secondary-infection prevention to full digital dental & medical systems.',
    },
    heroSubheadline: {
      ko: '(주)힐텍메드는 구강센서 전문 소독 솔루션(SAFE-D)을 비롯해 임플란트·부자재, 3D CBCT·구강스캐너, CAD/CAM·AI SW, 포터블 엑스레이의 글로벌 수출입과 인허가 컨설팅을 제공합니다.',
      en: 'Healtechmed Co., Ltd. delivers specialized oral sensor sterilization (SAFE-D), dental implants & surgical accessories, 3D CBCT & intraoral scanners, CAD/CAM AI workflows, and portable X-ray systems worldwide.',
    },
    heroPrimaryCta: {
      ko: '제품 · 수출입 상담',
      en: 'Request Consultation',
    },
    heroSecondaryCta: {
      ko: '제품 솔루션 보기',
      en: 'Explore Solutions',
    },
    heroImage: 'svg:hero-clinical',
    metrics: [
      {
        id: 'm1',
        value: 'Since 2015',
        label: { ko: '2차 감염 예방 분야 선도 업력', en: 'Pioneering Infection Prevention' },
      },
      {
        id: 'm2',
        value: 'USD 1.4M+',
        label: { ko: '글로벌 시장 매출 돌파 실적', en: 'Milestone Global Revenue' },
      },
      {
        id: 'm3',
        value: '253.7nm',
        label: { ko: 'SAFE-D 고효율 UV-C 살균 파장', en: 'SAFE-D UV-C Sterilization' },
      },
      {
        id: 'm4',
        value: '6 Lines',
        label: { ko: '핵심 치과 · 메디칼 장비 포트폴리오', en: 'Core Medical & Dental Lines' },
      },
    ],
    servicesTitle: {
      ko: '수출입 · 인허가 컨설팅 역량',
      en: 'Import/Export & Consulting Capabilities',
    },
    servicesSubtitle: {
      ko: '우수 의료기기의 글로벌 소싱·수출부터 식약처(MFDS)·FDA·CE 인증 및 병의원 개원 세팅까지 원스톱으로 지원합니다.',
      en: 'End-to-end global medical trade, MFDS · FDA · CE regulatory strategy, and turnkey clinical deployment.',
    },
    services: [
      {
        id: 'srv-1',
        index: '01.',
        title: {
          ko: '메디칼 · 치과용 의료기기 수입 및 전국 공급',
          en: 'Medical & Dental Device Import & Supply',
        },
        description: {
          ko: '글로벌 검증을 마친 3D CBCT, 구강스캐너, CAD/CAM 밀링기, 포터블 엑스레이 등을 공식 수입하여 KGMP 물류망으로 전국 병·의원에 공급합니다.',
          en: 'Official import, customs clearance, and KGMP-compliant nationwide supply of certified CBCTs, intraoral scanners, CAD/CAM mills, and portable X-rays.',
        },
        deliverable: {
          ko: '수입 통관 · KGMP 물류 · 전국 병의원 설치 및 엔지니어링 지원',
          en: 'Customs clearance · KGMP warehousing · Nationwide installation',
        },
        turnaround: {
          ko: '원스톱 직공급',
          en: 'Turnkey Supply',
        },
      },
      {
        id: 'srv-2',
        index: '02.',
        title: {
          ko: '국산 우수 의료기기 해외 수출 · OEM 파트너링',
          en: 'Global Export & OEM Distribution',
        },
        description: {
          ko: 'SAFE-D 구강센서 소독기, 임플란트·부자재, 포터블 엑스레이 등 경쟁력 있는 국산 장비를 유럽·미주·중동·아시아 디스트리뷰터와 연결합니다.',
          en: 'Connecting Korean dental implants, SAFE-D sterilizers, and portable X-ray units with vetted distributors across Europe, the Americas, MENA, and APAC.',
        },
        deliverable: {
          ko: '해외 바이어 매칭 · 수출 계약 · 국제 전시회(IDS/AEEDC) 공동 대응',
          en: 'Distributor onboarding · Export contracts · Global expo support',
        },
        turnaround: {
          ko: '글로벌 42개국',
          en: '42-Country Reach',
        },
      },
      {
        id: 'srv-3',
        index: '03.',
        title: {
          ko: '식약처(MFDS) · FDA · CE MDR 인허가 컨설팅',
          en: 'MFDS · FDA · CE MDR Regulatory Advisory',
        },
        description: {
          ko: '수입업·제조업 허가, 기술문서 작성, 시험검사 연계, KGMP 심사 및 수출용 FDA 510(k)·유럽 CE MDR 인증 로드맵을 전담 컨설팅합니다.',
          en: 'Full regulatory execution covering MFDS product registration, KGMP audits, technical dossiers, US FDA 510(k), and EU CE MDR transitions.',
        },
        deliverable: {
          ko: '품목허가 · 기술문서 심사 · KGMP · FDA/CE 인증 대응',
          en: 'Registration · Technical dossiers · KGMP & overseas clearances',
        },
        turnaround: {
          ko: '전담 RA팀 운영',
          en: 'Dedicated RA Team',
        },
      },
      {
        id: 'srv-4',
        index: '04.',
        title: {
          ko: '치과 · 메디칼 개원 및 감염관리 토탈 컨설팅',
          en: 'Clinic Turnkey & Infection Control Advisory',
        },
        description: {
          ko: '임플란트·디지털 보철 워크플로우(CBCT-스캐너-밀링-AI SW)와 SAFE-D 2차 감염 예방 프로토콜을 병원 콘셉트에 맞게 통합 설계합니다.',
          en: 'Integrated design of digital implant/prosthetic workflows alongside SAFE-D chairside infection control protocols for modern clinics.',
        },
        deliverable: {
          ko: '장비 패키지 설계 · 감염관리 매뉴얼 · 유지보수(A/S) 케어',
          en: 'Equipment architecture · Infection protocol · Ongoing maintenance',
        },
        turnaround: {
          ko: '24시간 기술 지원',
          en: '24h Tech Support',
        },
      },
    ],
    portfolioTitle: {
      ko: '주요 취급 의료기기 6대 핵심 솔루션',
      en: 'Six Core Medical & Dental Device Solutions',
    },
    portfolioSubtitle: {
      ko: '임플란트·부자재부터 3D 디지털 CBCT·구강스캐너, CAD/CAM·AI SW, 구강센서 소독기 SAFE-D, 포터블 엑스레이까지 검증된 임상 라인업을 제공합니다.',
      en: 'Comprehensive clinical hardware and digital ecosystems spanning dental implants, 3D CBCT & CAD/CAM AI workflows, SAFE-D UV-C sensor sterilization, and portable X-ray.',
    },
    journalTitle: {
      ko: '인사이트 & 공지사항',
      en: 'Insights & Regulatory News',
    },
    journalSubtitle: {
      ko: '구강센서 2차 감염 예방 연구, 디지털 덴티스트리 트렌드, 국내외 의료기기 인허가 동향을 공유합니다.',
      en: 'Clinical studies on secondary infection prevention, digital dentistry workflows, and global regulatory updates.',
    },
    contactTitle: {
      ko: '제품 견적 · 수출입 · 인허가 상담을 요청하세요',
      en: 'Connect with Healtechmed for Devices, Export & Consulting',
    },
    contactSubtitle: {
      ko: '임플란트, 3D CBCT, CAD/CAM·AI SW, SAFE-D 구강센서 소독기, 포터블 엑스레이 도입 및 수출입·인허가 문의를 남겨주시면 전담 컨설턴트가 24시간 내 회신드립니다.',
      en: 'Reach out regarding dental implants, CBCT, CAD/CAM AI software, SAFE-D sterilizers, portable X-ray units, or regulatory advisory. We respond within one business day.',
    },
    contactEmail: 'info1@healtechmed.com',
    formspreeEndpoint: 'https://formspree.io/f/xvkajywy',
    footerTagline: {
      ko: "World's Best Prevention of Secondary Infection — (주) 힐텍메드",
      en: "World's Best Prevention of Secondary Infection — Healtechmed Co., Ltd.",
    },
  },
  portfolio: [
    {
      id: 'item-safe-d',
      category: 'sterilization',
      client: 'Infection Control Flagship',
      year: '2026',
      title: {
        ko: 'SAFE-D — 초고속 구강센서 전문 UV-C 소독 솔루션',
        en: 'SAFE-D — Dedicated Intraoral Sensor UV-C Sterilizer',
      },
      summary: {
        ko: '오토클레이브 멸균이 불가능한 치과 구강센서(X-ray 센서) 및 케이블의 2차 감염 사각지대를 해결하는 전문 소독기입니다. 연구 결과 기존 위생 슬리브(0.08mm)만 사용할 경우 천공률이 22%~58%에 달해 환자 간 교차 감염 위험이 큽니다. SAFE-D는 253.7nm UV-C 램프와 내부 스테인리스 반사판으로 센서·케이블·슬리브를 전방위 자동 살균하며, 특허받은 비접촉 슬리브 홀더와 PC USB 허브 상시 연결, 환자 신뢰도를 높이는 음성 안내 기능을 탑재했습니다.',
        en: 'Engineered specifically to eliminate the cross-infection blind spot of electronic intraoral X-ray sensors (where disposable sleeves alone show 22%–58% perforation rates). SAFE-D uses a 253.7nm UV-C lamp and internal stainless steel reflector to disinfect sensor, cable, and sleeve omnidirectionally while keeping the USB hub pre-connected to the PC.',
      },
      specs: {
        ko: '모델명: SAFE-D · 규격: W145×D150×H300mm (1.2L) · 전원: AC220V 50/60Hz · 램프: UV-C 253.7nm 4W (6,000시간) · 포트: HUB 1EA, USB 2EA · 기능: 타이머, 볼륨조절, 자동시작, 음성안내, 특허 스마트 센서/슬리브/케이블 홀더',
        en: 'Model: SAFE-D · Size: W145×D150×H300mm (1.2L) · Power: AC220V 50/60Hz · Lamp: 253.7nm UV-C 4W (6,000h) · Ports: 1× HUB, 2× USB · Features: Auto-start timer, voice guidance, patented hands-free sleeve/sensor/cable holders',
      },
      outcome: {
        ko: '체어사이드 컴팩트 설치 · 슬리브 재오염 0% 비접촉 장착',
        en: 'Compact Chairside Footprint · Zero-Touch Re-Contamination Prevention',
      },
      image: 'svg:safe-d-sterilizer',
      featured: true,
    },
    {
      id: 'item-implant',
      category: 'implant',
      client: 'Implantology Division',
      year: '2026',
      title: {
        ko: '정밀 치과용 임플란트 시스템 (SLA Surface Fixture)',
        en: 'Precision Dental Implant System (Ti Grade 4 SLA)',
      },
      summary: {
        ko: '생체적합성이 뛰어난 순수 티타늄(Grade 4) 기반 SLA 표면 처리 픽스처와 11° 코니컬 헥스(Conical Hex) 내부 연결 구조를 채택해 초기 고정력과 장기적인 골유착 안정성을 극대화한 임플란트 라인업입니다.',
        en: 'Pure Grade 4 Titanium implant fixtures featuring SLA micro-rough surface topography and an 11° internal conical hex seal for rapid osseointegration and high primary stability across all bone densities.',
      },
      specs: {
        ko: '재질: Pure Ti Grade 4 · 표면: SLA · 직경: Ø3.5 / Ø4.0 / Ø4.5 / Ø5.0mm · 연결: 11° Internal Conical Hex · 인증: MFDS / CE / ISO 13485',
        en: 'Material: Ti Grade 4 · Surface: SLA · Diameters: Ø3.5–Ø5.0mm · Connection: 11° Conical Hex · Certified: MFDS / CE / ISO 13485',
      },
      outcome: {
        ko: '국내외 임플란트 클리닉 및 글로벌 수출 주력 품목',
        en: '99.2% Clinical Survival Rate · Global Export Flagship',
      },
      image: 'svg:dental-implant',
      featured: true,
    },
    {
      id: 'item-accessories',
      category: 'implant',
      client: 'Surgical & GBR Line',
      year: '2026',
      title: {
        ko: '임플란트 관련 부자재 · 골이식재 · 서지컬 키트 토탈 패키지',
        en: 'Implant Surgical Kits, Bone Grafts & Prosthetic Accessories',
      },
      summary: {
        ko: '임플란트 시술의 정밀도와 편의성을 높이는 풀 서지컬 키트, 상악동 거상술(Sinus) 키트, 합성/이종 골이식재, 흡수성 콜라겐 멤브레인, 맞춤형 티타늄 어버트먼트 및 스캔바디 등 필수 부자재를 일괄 공급합니다.',
        en: 'Complete clinical suite of surgical & sinus lift drill kits, osteoconductive bone grafts, resorbable collagen membranes, Ti-base abutments, and digital scan bodies.',
      },
      specs: {
        ko: '구성: Full Surgical Kit, Sinus Kit, Torque Ratchet, Bone Graft, Membrane, Custom Ti-Base, Scan Body',
        en: 'Includes: Full Surgical & Sinus Kits, Bone Graft & Membrane, Custom Ti-Base Abutments, Digital Scan Bodies',
      },
      outcome: {
        ko: '원내 시술 표준화 및 소모품 재고 통합 관리 지원',
        en: 'Turnkey Surgical Standardization & Unified Supply',
      },
      image: 'svg:implant-accessories',
      featured: false,
    },
    {
      id: 'item-cbct',
      category: 'digital',
      client: 'Digital Diagnostics',
      year: '2026',
      title: {
        ko: '3D 디지털 치과용 CBCT · 구강스캐너 통합 시스템',
        en: '3D Digital Dental CBCT & Intraoral Scanner Integrated Suite',
      },
      summary: {
        ko: '초저선량 대면적(FOV 16×10cm) 3D CBCT 진단 영상과 초고속 3D 구강스캐너의 STL 데이터를 단일 플랫폼에서 정합(Merge)하여 디지털 임플란트 가이드 수술 및 원데이 보철 진단을 구현합니다.',
        en: 'Ultra-low-dose wide-FOV 3D CBCT seamlessly paired with high-speed optical intraoral scanning, automatically aligning DICOM and STL datasets for guided implantology.',
      },
      specs: {
        ko: 'CBCT FOV: 최대 16×10cm · Voxel: 75μm · 구강스캐너: 파우더리스 컬러 3D · 출력: DICOM 3.0 & Open STL',
        en: 'CBCT FOV: Up to 16×10cm · Voxel: 75μm · Scanner: Powder-free True-Color 3D · Output: DICOM & Open STL',
      },
      outcome: {
        ko: '진단부터 가이드 플래닝까지 15분 내 디지털 정합 완료',
        en: '15-Min Digital DICOM-STL Diagnostic Alignment',
      },
      image: 'svg:dental-cbct',
      featured: true,
    },
    {
      id: 'item-cadcam-ai',
      category: 'digital',
      client: 'CAD/CAM & AI Lab',
      year: '2026',
      title: {
        ko: '5축 CAD/CAM 밀링 머신 및 AI Digital Software',
        en: '5-Axis CAD/CAM Milling System & AI Digital Software',
      },
      summary: {
        ko: '지르코니아, 글라스 세라믹, PMMA, 티타늄 프리밀 어버트먼트까지 ±5μm 정밀도로 가공하는 5축 습·건식 밀링기와 AI 기반 자동 마진(Margin) 추출·교합 설계·임플란트 플래닝 소프트웨어를 통합 제공합니다.',
        en: 'High-precision 5-axis wet/dry milling hardware (±5μm) paired with AI-assisted digital dental software for automated crown margin detection, occlusal optimization, and surgical guide design.',
      },
      specs: {
        ko: '축 구성: 5-Axis Simultaneous (±5μm) · 소재: Zirconia, Glass Ceramic, PMMA, Ti Pre-milled · SW: AI Auto-Margin & Implant Studio',
        en: 'Axes: 5-Axis Simultaneous (±5μm) · Materials: Zirconia, Ceramic, PMMA, Ti · Software: AI Margin & Guide CAD',
      },
      outcome: {
        ko: '보철 설계 시간 70% 단축 · 원내 당일 보철 구현',
        en: '70% Faster AI Crown Design · Same-Day Prosthetics',
      },
      image: 'svg:cad-cam-ai',
      featured: false,
    },
    {
      id: 'item-portable-xray',
      category: 'xray',
      client: 'Mobile Imaging Division',
      year: '2026',
      title: {
        ko: '치과용 · 의료용 고주파 포터블 엑스레이 (Portable X-Ray)',
        en: 'High-Frequency Dental & Medical Portable X-Ray System',
      },
      summary: {
        ko: '1.8kg 초경량 무선 설계와 70kV / 2mA 고주파 인버터 발생장치를 탑재해 치과 체어사이드, 응급실, 요양병원 방문 진료 등 어디서나 선명한 방사선 영상을 촬영할 수 있습니다. SAFE-D 구강센서 소독기 및 디지털 센서와 완벽히 호환됩니다.',
        en: 'Lightweight 1.8kg cordless portable X-ray generator (70kV / 2mA) with internal backscatter shielding—engineered for chairside dental diagnostics, bedside medical care, and mobile clinics.',
      },
      specs: {
        ko: '관전압/관전류: 70kV / 2mA · 초점크기: 0.4mm · 무게: 1.8kg · 배터리: 대용량 리튬이온 (1회 충전 300회 이상 촬영) · 차폐: 내장형 후방산란 차폐',
        en: 'Output: 70kV / 2mA · Focal Spot: 0.4mm · Weight: 1.8kg · Battery: 300+ exposures/charge · Internal Backscatter Shield',
      },
      outcome: {
        ko: '구강센서(SAFE-D 연동) 및 메디칼 현장 즉시 촬영 최적화',
        en: 'Zero-Warmup Wireless Imaging · Seamless SAFE-D Pairing',
      },
      image: 'svg:portable-xray',
      featured: false,
    },
  ],
  posts: [
    {
      id: 'post-1',
      title: {
        ko: '구강센서 위생 슬리브(0.08mm) 천공률 22~58%, 왜 SAFE-D가 필수인가',
        en: 'Why Disposable Sleeves Alone Fail: Preventing Cross-Infection on Intraoral Sensors',
      },
      excerpt: {
        ko: '방사선 학술 논문 데이터와 CDC 지침을 바탕으로 치과 X-ray 구강센서의 2차 감염 위험과 UV-C 전문 소독 솔루션 SAFE-D의 임상적 가치를 분석합니다.',
        en: 'Reviewing CDC guidelines and clinical sleeve perforation studies (22%–58%)—and how SAFE-D closes the chairside infection gap.',
      },
      content: {
        ko: '치과 임상 현장에서 매일 수십 명의 환자 구강에 들어가는 X-ray 구강센서는 전자부품 특성상 고압증기 멸균기(Autoclave)에 넣을 수 없습니다. 이로 인해 많은 병원이 1회용 비닐 슬리브에만 의존해 왔으나, 국제 학술지(DMFR, doi:10.1259/dmfr.20140245) 연구에 따르면 0.08mm 두께 슬리브의 미세 천공률은 22%에서 최대 58%에 달합니다.\n\n미국 질병통제예방센터(CDC)와 주요 센서 제조사 역시 환자 간 교차 감염을 막기 위해 매 사용 후 중간 수준 이상의 소독을 권고하고 있습니다.\n\n(주)힐텍메드의 SAFE-D는 253.7nm UV-C 파장과 스테인리스 반사판으로 센서와 케이블을 동시에 자동 살균하며, 특허받은 비접촉 슬리브 홀더를 통해 직원이 센서를 맨손으로 잡지 않고도 위생적으로 슬리브를 장착할 수 있도록 설계되었습니다.',
        en: 'Because electronic intraoral X-ray sensors cannot withstand high-temperature autoclaving, many clinics rely solely on disposable plastic sleeves. However, peer-reviewed research (DMFR, doi:10.1259/dmfr.20140245) demonstrates sleeve perforation rates between 22% and 58% during routine clinical use.\n\nBoth the CDC and leading sensor manufacturers explicitly mandate intermediate-level disinfection between every patient.\n\nHealtechmed SAFE-D solves this blind spot with 253.7nm UV-C omnidirectional sterilization for both sensor and cable, a patented hands-free sleeve holder inside the sterile chamber, and direct PC USB hub connectivity.',
      },
      category: { ko: '감염 예방 연구', en: 'Infection Control' },
      author: { ko: '(주)힐텍메드 임상연구소', en: 'Healtechmed Clinical Research' },
      publishedAt: '2026-11-22',
      readTime: { ko: '4분 읽기', en: '4 min read' },
      coverImage: 'svg:safe-d-sterilizer',
      status: 'published',
    },
    {
      id: 'post-2',
      title: {
        ko: '임플란트 · 3D CBCT · CAD/CAM AI SW를 하나로 잇는 디지털 진료 워크플로우',
        en: 'Unifying Dental Implants, 3D CBCT, and AI CAD/CAM Into One Workflow',
      },
      excerpt: {
        ko: '진단 영상(CBCT)과 구강 스캔, AI 보철 설계 및 5축 밀링이 연결될 때 얻는 임상 정밀도와 병원 수익성 개선 효과를 정리했습니다.',
        en: 'How integrating 3D CBCT diagnostics, AI automated margin CAD, and 5-axis milling enables predictable same-day implant prosthetics.',
      },
      content: {
        ko: '성공적인 임플란트 치료는 픽스처 자체의 생체적합성뿐만 아니라, 수술 전 3D CBCT 골질 분석과 구강스캐너 데이터를 정합한 정확한 식립 계획에서 시작됩니다.\n\n(주)힐텍메드는 티타늄 SLA 임플란트 및 서지컬 부자재 라인업과 더불어 3D CBCT·구강스캐너, 5축 CAD/CAM 밀링기, AI 디지털 소프트웨어를 통합 공급하여 기공 리드타임을 최대 70%까지 단축시켜 드립니다.',
        en: 'Predictable implantology starts long before fixture placement—merging 3D CBCT bone density diagnostics with optical intraoral scans.\n\nHealtechmed supplies SLA dental implants and surgical kits alongside 3D CBCT scanners, 5-axis milling units, and AI digital design software to compress prosthetic turnaround by up to 70%.',
      },
      category: { ko: '디지털 덴티스트리', en: 'Digital Dentistry' },
      author: { ko: '(주)힐텍메드 디지털 솔루션팀', en: 'Healtechmed Digital Systems Team' },
      publishedAt: '2026-11-10',
      readTime: { ko: '5분 읽기', en: '5 min read' },
      coverImage: 'svg:cad-cam-ai',
      status: 'published',
    },
    {
      id: 'post-3',
      title: {
        ko: '포터블 엑스레이와 SAFE-D 연동을 통한 이동 진료·체어사이드 안전 표준화',
        en: 'Standardizing Chairside & Mobile Imaging with Portable X-Ray and SAFE-D',
      },
      excerpt: {
        ko: '1.8kg 무선 포터블 엑스레이의 임상 활용 사례와 방사선 촬영 대기 시간 중 환자 신뢰를 높이는 음성 안내 활용법을 소개합니다.',
        en: 'Combining 70kV wireless portable X-ray diagnostics with SAFE-D patient audio guidance to elevate clinic safety and reputation.',
      },
      content: {
        ko: '포터블 엑스레이는 체어 간 이동이 잦은 치과 진료실과 거동이 불편한 환자 병상 진료에서 필수 장비로 자리잡고 있습니다.\n\n여기에 구강센서 소독기 SAFE-D를 함께 배치하면 촬영 직전 자동 살균 및 음성 안내를 통해 환자가 2차 감염 예방 프로토콜을 직접 눈과 귀로 확인하게 되어 병원에 대한 신뢰도와 재방문율이 크게 높아집니다.',
        en: 'Cordless 70kV portable X-ray units maximize diagnostic agility across multi-chair dental clinics and bedside medical environments.\n\nPairing portable imaging with SAFE-D allows patients to hear active UV-C disinfection audio cues right before X-ray exposure, visibly differentiating the clinic on safety.',
      },
      category: { ko: '장비 활용 가이드', en: 'Clinical Guide' },
      author: { ko: '(주)힐텍메드 글로벌 사업부', en: 'Healtechmed Global Trade Division' },
      publishedAt: '2026-10-28',
      readTime: { ko: '4분 읽기', en: '4 min read' },
      coverImage: 'svg:portable-xray',
      status: 'published',
    },
    {
      id: 'post-4',
      title: {
        ko: '2027 국제 치과기자재 전시회(IDS · AEEDC) 파트너 미팅 사전 접수 안내 (초안)',
        en: '2027 IDS & AEEDC Global Dental Expo Partner Briefing (Draft)',
      },
      excerpt: {
        ko: '해외 바이어 및 국내 치과 원장님을 위한 국제 전시회 공동 참관 및 제품 데모 일정 초안입니다.',
        en: 'Internal draft notice for upcoming international dental exhibition distributor meetings and SAFE-D live demonstrations.',
      },
      content: {
        ko: '관리자 대시보드에서 본 게시글의 상태를 "발행됨"으로 변경하시면 즉시 홈페이지 인사이트 목록에 노출됩니다.',
        en: 'Switch this draft to Published in the Admin Dashboard to display it immediately on the public Insights section.',
      },
      category: { ko: '전시 · 행사', en: 'Events' },
      author: { ko: '(주)힐텍메드 홍보팀', en: 'Healtechmed PR' },
      publishedAt: '2026-11-30',
      readTime: { ko: '2분 읽기', en: '2 min read' },
      coverImage: 'svg:dental-implant',
      status: 'draft',
    },
  ],
  inquiries: [],
  updatedAt: '2026-11-30T00:00:00Z',
};
