import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { STUDIO_MEDIA_GALLERY } from '../data/defaultStudioData';
import { Language } from '../types/studio';
import { StudioImage } from './StudioImage';

interface ImagePickerFieldProps {
  value: string;
  onChange: (nextUrl: string) => void;
  label: string;
  lang: Language;
}

export const ImagePickerField: React.FC<ImagePickerFieldProps> = ({
  value,
  onChange,
  label,
  lang,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    if (!file.type.startsWith('image/')) {
      setUploadError(lang === 'ko' ? '이미지 파일만 업로드할 수 있습니다.' : 'Please select a valid image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError(lang === 'ko' ? '5MB 이하의 이미지를 선택해 주세요.' : 'Image must be smaller than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <label className="text-xs font-medium" style={{ color: 'var(--studio-muted)' }}>
          {label}
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--studio-surface-elevated)',
              border: '1px solid var(--studio-border)',
              borderRadius: '8px',
              color: 'var(--studio-text)',
            }}
          >
            <Upload className="w-3.5 h-3.5" />
            {lang === 'ko' ? '파일 업로드' : 'Upload File'}
          </button>
          <button
            type="button"
            onClick={() => setShowGallery((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: showGallery ? 'var(--studio-accent)' : 'var(--studio-surface-elevated)',
              border: '1px solid var(--studio-border)',
              borderRadius: '8px',
              color: showGallery ? 'var(--studio-accent-contrast)' : 'var(--studio-text)',
            }}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {lang === 'ko' ? '스튜디오 갤러리' : 'Studio Assets'}
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div
          className="w-24 h-16 shrink-0 overflow-hidden"
          style={{
            border: '1px solid var(--studio-border)',
            borderRadius: '8px',
            backgroundColor: 'var(--studio-bg)',
          }}
        >
          <StudioImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 w-full relative">
          <LinkIcon
            className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--studio-muted)' }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={lang === 'ko' ? '이미지 URL 또는 경로 입력' : 'Paste image URL or path'}
            className="w-full pl-9 pr-3 py-2 text-xs focus:outline-none"
            style={{
              backgroundColor: 'var(--studio-bg)',
              border: '1px solid var(--studio-border)',
              borderRadius: '8px',
              color: 'var(--studio-text)',
            }}
          />
        </div>
      </div>

      {uploadError && (
        <p className="text-xs text-red-400">{uploadError}</p>
      )}

      {showGallery && (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3"
          style={{
            backgroundColor: 'var(--studio-bg)',
            border: '1px solid var(--studio-border)',
            borderRadius: '10px',
          }}
        >
          {STUDIO_MEDIA_GALLERY.map((asset) => {
            const isSelected = value === asset.url;
            return (
              <button
                key={asset.url}
                type="button"
                onClick={() => {
                  onChange(asset.url);
                  setShowGallery(false);
                }}
                className="text-left group cursor-pointer overflow-hidden transition-opacity"
                style={{
                  border: isSelected
                    ? '2px solid var(--studio-accent)'
                    : '1px solid var(--studio-border)',
                  borderRadius: '8px',
                  backgroundColor: 'var(--studio-surface)',
                }}
              >
                <div className="h-16 w-full overflow-hidden">
                  <StudioImage src={asset.url} alt={asset.label} className="w-full h-full object-cover" />
                </div>
                <div className="px-2 py-1.5 text-[11px] truncate" style={{ color: 'var(--studio-text)' }}>
                  {asset.label}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
