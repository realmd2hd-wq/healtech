import { BodyFontOption, DisplayFontOption, RadiusStyle, ThemeSettings } from '../types/studio';

function getContrastTextColor(hexColor: string): string {
  const clean = hexColor.replace('#', '');
  if (clean.length !== 6) return '#FFFFFF';
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  // Relative luminance formula
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#09090B' : '#FFFFFF';
}

function getDisplayFontStack(font: DisplayFontOption): string {
  switch (font) {
    case 'Playfair Display':
      return '"Playfair Display", "Noto Serif KR", Georgia, serif';
    case 'Cormorant Garamond':
      return '"Cormorant Garamond", "Noto Serif KR", Georgia, serif';
    case 'Bricolage Grotesque':
      return '"Bricolage Grotesque", "Noto Sans KR", sans-serif';
    case 'Plus Jakarta Sans':
      return '"Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    case 'Outfit':
    default:
      return '"Outfit", "Noto Sans KR", sans-serif';
  }
}

function getBodyFontStack(font: BodyFontOption): string {
  switch (font) {
    case 'Noto Serif KR':
      return '"Noto Serif KR", "Playfair Display", serif';
    case 'Noto Sans KR':
      return '"Noto Sans KR", "Plus Jakarta Sans", sans-serif';
    case 'DM Sans':
      return '"DM Sans", "Noto Sans KR", sans-serif';
    case 'Plus Jakarta Sans':
    default:
      return '"Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  }
}

function getRadiusPx(style: RadiusStyle): string {
  switch (style) {
    case 'sharp':
      return '4px';
    case 'soft':
      return '18px';
    case 'refined':
    default:
      return '12px';
  }
}

export function applyThemeToDocument(theme: ThemeSettings): void {
  const root = document.documentElement;
  root.style.setProperty('--studio-bg', theme.bgColor);
  root.style.setProperty('--studio-surface', theme.surfaceColor);
  root.style.setProperty('--studio-surface-elevated', theme.surfaceElevatedColor);
  root.style.setProperty('--studio-border', theme.borderColor);
  root.style.setProperty('--studio-text', theme.textColor);
  root.style.setProperty('--studio-muted', theme.mutedTextColor);
  root.style.setProperty('--studio-accent', theme.accentColor);
  root.style.setProperty('--studio-accent-hover', theme.accentHoverColor);
  root.style.setProperty('--studio-accent-contrast', getContrastTextColor(theme.accentColor));
  root.style.setProperty('--studio-radius', getRadiusPx(theme.radiusStyle));
  root.style.setProperty('--font-display', getDisplayFontStack(theme.displayFont));
  root.style.setProperty('--font-body', getBodyFontStack(theme.bodyFont));
}

export function isLightBackground(hexColor: string): boolean {
  const clean = hexColor.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55;
}
