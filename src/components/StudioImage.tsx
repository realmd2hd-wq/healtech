import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  lightFrame?: boolean;
}

const renderClinicalSvg = (key: string, title: string) => {
  switch (key) {
    case 'svg:hero-clinical':
      return (
        <div
          className="w-full h-full flex flex-col justify-between p-5 sm:p-7 select-none overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #fff7ed 55%, #f8fafc 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
            <img
              src="/assets/aistudio/healtechmed_logo_out__EN_e2c7135e.jpg"
              alt="Healtechmed Official Logo"
              className="h-8 sm:h-10 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-mono-tabular text-[11px] font-medium text-slate-500 text-right">
              ISO 13485 · KGMP · CE MDR
            </span>
          </div>

          <div className="my-auto py-3">
            <svg
              viewBox="0 0 460 200"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto max-h-56"
              role="img"
              aria-label={title}
            >
              <defs>
                <pattern id="clinicalGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="460" height="200" rx="10" fill="url(#clinicalGrid)" />
              <rect x="12" y="12" width="436" height="176" rx="8" fill="none" stroke="#cbd5e1" strokeWidth="1" />

              {/* SAFE-D cylindrical silhouette */}
              <rect x="36" y="42" width="80" height="114" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
              <ellipse cx="76" cy="48" rx="40" ry="8" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.5" />
              <rect x="68" y="64" width="16" height="66" rx="4" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.4" />
              <text
                x="76"
                y="146"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#475569"
                fontFamily="JetBrains Mono, monospace"
              >
                SAFE-D
              </text>

              {/* Core Product Ecosystem Nodes */}
              <rect x="142" y="28" width="286" height="30" rx="6" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="152" y="36" width="12" height="14" rx="3" fill="#ea580c" />
              <text x="174" y="47" fontSize="11" fontWeight="600" fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif">
                SAFE-D UV-C Sensor Sterilizer
              </text>

              <rect x="142" y="66" width="286" height="30" rx="6" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="152" y="74" width="12" height="14" rx="3" fill="#f59e0b" />
              <text x="174" y="85" fontSize="11" fontWeight="600" fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif">
                Dental Implants &amp; Surgical Kits
              </text>

              <rect x="142" y="104" width="286" height="30" rx="6" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="152" y="112" width="12" height="14" rx="3" fill="#ea580c" />
              <text x="174" y="123" fontSize="11" fontWeight="600" fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif">
                3D CBCT · CAD/CAM · AI Software
              </text>

              <rect x="142" y="142" width="286" height="30" rx="6" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="152" y="150" width="12" height="14" rx="3" fill="#64748b" />
              <text x="174" y="161" fontSize="11" fontWeight="600" fill="#1e293b" fontFamily="Plus Jakarta Sans, sans-serif">
                Portable Dental &amp; Medical X-Ray
              </text>
            </svg>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-500">
            <span className="truncate">World&apos;s Best Prevention of Secondary Infection</span>
            <span className="font-mono-tabular font-semibold text-orange-600 shrink-0">SINCE 2015</span>
          </div>
        </div>
      );

    case 'svg:safe-d-sterilizer':
      return (
        <div className="w-full h-full bg-gradient-to-br from-white via-orange-50/40 to-slate-50 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            {/* SAFE-D Unit Isometric Front */}
            <rect x="38" y="42" width="100" height="172" rx="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />
            <ellipse cx="88" cy="48" rx="50" ry="10" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.6" />
            {/* Open Door / Internal Stainless Reflector & UV-C Lamp */}
            <rect x="57" y="72" width="62" height="110" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
            <line x1="76" y1="82" x2="76" y2="172" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
            <line x1="100" y1="82" x2="100" y2="172" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 3" />
            <rect x="80" y="112" width="16" height="28" rx="4" fill="#1e293b" />
            <text
              x="88"
              y="202"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#475569"
              fontFamily="JetBrains Mono, monospace"
            >
              SAFE-D UV-C
            </text>

            {/* Technical Callout Badges */}
            <rect x="162" y="42" width="246" height="36" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="285"
              y="64"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#c2410c"
              fontFamily="JetBrains Mono, monospace"
            >
              253.7nm UV-C · 4W Lamp
            </text>

            <rect x="162" y="88" width="246" height="36" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="285"
              y="110"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Hands-Free Sleeve Holder
            </text>

            <rect x="162" y="134" width="246" height="36" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="285"
              y="156"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              2× USB + 1× HUB Pre-Link
            </text>

            <rect x="162" y="180" width="246" height="36" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="285"
              y="202"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#ea580c"
              fontFamily="JetBrains Mono, monospace"
            >
              W145 × D150 × H300 (1.2L)
            </text>
          </svg>
        </div>
      );

    case 'svg:dental-implant':
      return (
        <div className="w-full h-full bg-gradient-to-br from-white via-slate-50 to-orange-50/50 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <circle cx="102" cy="130" r="68" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <circle cx="102" cy="130" r="50" fill="none" stroke="#ea580c" strokeWidth="1.6" strokeDasharray="5 4" />
            {/* Implant fixture threads */}
            <path d="M84 77 H120 L114 171 C112 181 92 181 90 171 Z" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.2" />
            <line x1="86" y1="95" x2="118" y2="95" stroke="#ea580c" strokeWidth="2" />
            <line x1="87" y1="110" x2="117" y2="110" stroke="#ea580c" strokeWidth="2" />
            <line x1="88" y1="125" x2="116" y2="125" stroke="#ea580c" strokeWidth="2" />
            <line x1="89" y1="140" x2="115" y2="140" stroke="#ea580c" strokeWidth="2" />
            <line x1="90" y1="155" x2="114" y2="155" stroke="#ea580c" strokeWidth="2" />

            <rect x="192" y="48" width="216" height="44" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="300"
              y="74"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#c2410c"
              fontFamily="JetBrains Mono, monospace"
            >
              Ti Grade 4 · SLA
            </text>
            <rect x="192" y="106" width="216" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="300"
              y="133"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              11° Conical Hex Seal
            </text>
            <rect x="192" y="166" width="216" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="300"
              y="193"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Ø3.5 – Ø5.0 mm Line
            </text>
          </svg>
        </div>
      );

    case 'svg:implant-accessories':
      return (
        <div className="w-full h-full bg-gradient-to-br from-slate-50 via-white to-orange-50/40 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            {/* Surgical Kit Grid */}
            <rect x="32" y="42" width="146" height="176" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
            <rect x="46" y="60" width="20" height="88" rx="4" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.5" />
            <rect x="78" y="60" width="20" height="98" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
            <rect x="110" y="60" width="20" height="78" rx="4" fill="#fff7ed" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="142" y="74" width="18" height="74" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
            <text
              x="105"
              y="196"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#475569"
              fontFamily="JetBrains Mono, monospace"
            >
              FULL SURGICAL KIT
            </text>

            <rect x="196" y="44" width="212" height="48" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="302"
              y="72"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#c2410c"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Bone Graft &amp; Membrane
            </text>
            <rect x="196" y="106" width="212" height="48" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="302"
              y="134"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Custom Ti Abutments
            </text>
            <rect x="196" y="168" width="212" height="48" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="302"
              y="196"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Sinus &amp; GBR Consumables
            </text>
          </svg>
        </div>
      );

    case 'svg:dental-cbct':
      return (
        <div className="w-full h-full bg-gradient-to-br from-white via-slate-50 to-orange-50/60 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <circle cx="108" cy="130" r="66" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="108" cy="130" r="46" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="10 6" />
            <circle cx="108" cy="130" r="22" fill="#fff7ed" stroke="#f59e0b" strokeWidth="2" />
            <path d="M108 64 V196 M42 130 H174" stroke="#cbd5e1" strokeWidth="1" />

            <rect x="198" y="48" width="210" height="44" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="303"
              y="74"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#c2410c"
              fontFamily="JetBrains Mono, monospace"
            >
              3D FOV 16×10 cm
            </text>
            <rect x="198" y="106" width="210" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="303"
              y="133"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Intraoral 3D Scan
            </text>
            <rect x="198" y="166" width="210" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="303"
              y="193"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              STL + DICOM Merge
            </text>
          </svg>
        </div>
      );

    case 'svg:cad-cam-ai':
      return (
        <div className="w-full h-full bg-gradient-to-br from-white via-orange-50/40 to-slate-50 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="32" y="44" width="154" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <path d="M50 166 L88 94 L126 134 L166 76" fill="none" stroke="#ea580c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="88" cy="94" r="5" fill="#ea580c" />
            <circle cx="126" cy="134" r="5" fill="#f59e0b" />
            <circle cx="166" cy="76" r="5" fill="#ea580c" />
            <text
              x="109"
              y="196"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#475569"
              fontFamily="JetBrains Mono, monospace"
            >
              AI MARGIN + 5-AXIS
            </text>

            <rect x="202" y="44" width="206" height="48" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="305"
              y="72"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#ea580c"
              fontFamily="JetBrains Mono, monospace"
            >
              5-AXIS ±5μm
            </text>
            <rect x="202" y="106" width="206" height="48" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="305"
              y="134"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              AI Digital Crown SW
            </text>
            <rect x="202" y="168" width="206" height="48" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="305"
              y="196"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Wet &amp; Dry Zirconia
            </text>
          </svg>
        </div>
      );

    case 'svg:portable-xray':
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-white via-slate-50 to-amber-50/50 flex items-center justify-center p-4 sm:p-5">
          <svg
            viewBox="0 0 440 260"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-w-full max-h-full"
            role="img"
            aria-label={title}
          >
            <rect x="12" y="12" width="416" height="236" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            {/* Portable X-Ray Camera Body + Cone */}
            <rect x="38" y="74" width="102" height="72" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.8" />
            <rect x="140" y="90" width="42" height="40" rx="4" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.8" />
            <rect x="70" y="146" width="28" height="44" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.4" />
            <circle cx="80" cy="110" r="16" fill="#ffffff" stroke="#ea580c" strokeWidth="2" />
            <circle cx="80" cy="110" r="6" fill="#ea580c" />
            {/* Radiation Beam Lines */}
            <line x1="186" y1="100" x2="210" y2="88" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="186" y1="110" x2="214" y2="110" stroke="#ea580c" strokeWidth="2" />
            <line x1="186" y1="120" x2="210" y2="132" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="3 3" />

            <rect x="220" y="48" width="188" height="46" rx="6" fill="#fff7ed" stroke="#fdba74" />
            <text
              x="314"
              y="75"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#c2410c"
              fontFamily="JetBrains Mono, monospace"
            >
              70kV · 2mA
            </text>
            <rect x="220" y="106" width="188" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="314"
              y="133"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Dental &amp; Medical
            </text>
            <rect x="220" y="164" width="188" height="46" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text
              x="314"
              y="191"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              1.8kg Wireless
            </text>
          </svg>
        </div>
      );
  }
};

export const StudioImage: React.FC<StudioImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  lightFrame = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (src && src.startsWith('svg:')) {
    return renderClinicalSvg(src, fallbackTitle || alt);
  }

  if (!src || failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--studio-accent) 16%, transparent), var(--studio-surface-elevated))',
          color: 'var(--studio-muted)',
        }}
      >
        <ImageOff className="w-6 h-6 mb-2 opacity-60" />
        <span className="text-xs font-medium tracking-wide opacity-80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  if (lightFrame) {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center p-6 sm:p-8">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-w-full max-h-full object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
