/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { PublicWebsite } from './components/PublicWebsite';
import { DEFAULT_STUDIO_DATA } from './data/defaultStudioData';
import { InquiryItem, Language, StudioDatabase } from './types/studio';
import { applyThemeToDocument } from './utils/themeUtils';

const STORAGE_KEY_DB = 'healtechmed_cms_db_v4';
const STORAGE_KEY_LANG = 'healtechmed_lang_v4';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      return saved === 'en' ? 'en' : 'ko';
    } catch {
      return 'ko';
    }
  });

  const [db, setDb] = useState<StudioDatabase>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_DB);
      if (cached) {
        const parsed = JSON.parse(cached) as StudioDatabase;
        return {
          ...parsed,
          site: {
            ...DEFAULT_STUDIO_DATA.site,
            ...parsed.site,
            formspreeEndpoint:
              parsed.site?.formspreeEndpoint || DEFAULT_STUDIO_DATA.site.formspreeEndpoint,
          },
        };
      }
    } catch {
      // Fallback to defaults
    }
    return DEFAULT_STUDIO_DATA;
  });

  const [viewMode, setViewMode] = useState<'public' | 'admin'>('public');
  const [saving, setSaving] = useState(false);
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);

  // Sync theme tokens to document root on every theme change
  useEffect(() => {
    applyThemeToDocument(db.theme);
  }, [db.theme]);

  // Sync document language attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Cache state locally on updates
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DB, JSON.stringify(db));
    } catch {
      // Ignore storage quota errors
    }
  }, [db]);

  // Hydrate from server database if available
  useEffect(() => {
    let active = true;
    fetch('/api/studio')
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return null;
        return res.json();
      })
      .then((payload: { data?: StudioDatabase | null } | null) => {
        if (!active || !payload?.data) return;
        if (
          payload.data.site &&
          payload.data.site.companySlogan &&
          !('contactPhone' in payload.data.site) &&
          !('testimonialQuote' in payload.data.site)
        ) {
          setDb({
            ...payload.data,
            site: {
              ...DEFAULT_STUDIO_DATA.site,
              ...payload.data.site,
              formspreeEndpoint:
                payload.data.site.formspreeEndpoint || DEFAULT_STUDIO_DATA.site.formspreeEndpoint,
            },
          });
        }
      })
      .catch(() => {
        // Offline or static host fallback already loaded from localStorage/default
      });
    return () => {
      active = false;
    };
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ko' ? 'en' : 'ko'));
  }, []);

  const handleUpdateDb = useCallback((updater: (prev: StudioDatabase) => StudioDatabase) => {
    setDb((prev) => ({
      ...updater(prev),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const handleSaveToServer = useCallback(async () => {
    setSaving(true);
    setSaveStatusMessage(null);
    try {
      const res = await fetch('/api/studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(db),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Save failed');
      }
      setSaveStatusMessage(lang === 'ko' ? '저장 완료' : 'Saved');
      setTimeout(() => setSaveStatusMessage(null), 3000);
    } catch {
      setSaveStatusMessage(lang === 'ko' ? '로컬에 저장됨' : 'Saved locally');
      setTimeout(() => setSaveStatusMessage(null), 3000);
    } finally {
      setSaving(false);
    }
  }, [db, lang]);

  const handleResetDefaults = useCallback(async () => {
    setSaving(true);
    try {
      await fetch('/api/studio', { method: 'DELETE' });
    } catch {
      // Ignore network error
    }
    setDb(DEFAULT_STUDIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY_DB);
    } catch {
      // Ignore storage error
    }
    setSaving(false);
    setSaveStatusMessage(lang === 'ko' ? '초기화 완료' : 'Defaults restored');
    setTimeout(() => setSaveStatusMessage(null), 3000);
  }, [lang]);

  const handleSubmitInquiry = useCallback(
    async (inquiryData: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>) => {
      const endpoint = (
        db.site.formspreeEndpoint || DEFAULT_STUDIO_DATA.site.formspreeEndpoint
      ).trim();

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(endpoint);
      } catch {
        throw new Error('Invalid Formspree endpoint URL.');
      }
      if (parsedUrl.protocol !== 'https:') {
        throw new Error('Formspree endpoint must use HTTPS.');
      }

      const formData = new FormData();
      formData.append('name', inquiryData.name);
      formData.append('email', inquiryData.email);
      formData.append('_replyto', inquiryData.email);
      formData.append(
        '_subject',
        `[Healtechmed] ${inquiryData.serviceType} - ${inquiryData.company || inquiryData.name}`
      );
      formData.append('company', inquiryData.company || '-');
      formData.append('serviceType', inquiryData.serviceType);
      formData.append('budget', inquiryData.budget);
      formData.append('message', inquiryData.message);
      formData.append('language', lang);

      const formspreeRes = await fetch(parsedUrl.toString(), {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!formspreeRes.ok) {
        let errMessage = 'Form submission failed.';
        try {
          const errBody = (await formspreeRes.json()) as {
            errors?: Array<{ message?: string }>;
            error?: string;
          };
          if (errBody?.errors?.length) {
            errMessage = errBody.errors.map((e) => e.message).filter(Boolean).join(', ');
          } else if (errBody?.error) {
            errMessage = errBody.error;
          }
        } catch {
          // Ignore JSON parse failure on error body
        }
        throw new Error(errMessage);
      }

      const newInquiry: InquiryItem = {
        ...inquiryData,
        id: `inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'new',
      };

      const nextDb: StudioDatabase = {
        ...db,
        inquiries: [newInquiry, ...db.inquiries],
        updatedAt: new Date().toISOString(),
      };
      setDb(nextDb);

      try {
        await fetch('/api/studio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nextDb),
        });
      } catch {
        // Already submitted to Formspree and saved in client state & localStorage
      }
    },
    [db, lang]
  );

  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        db={db}
        lang={lang}
        saving={saving}
        saveStatusMessage={saveStatusMessage}
        onToggleLang={handleToggleLang}
        onUpdateDb={handleUpdateDb}
        onSaveToServer={handleSaveToServer}
        onResetDefaults={handleResetDefaults}
        onExitAdmin={() => {
          setViewMode('public');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <PublicWebsite
      db={db}
      lang={lang}
      onToggleLang={handleToggleLang}
      onOpenAdmin={() => {
        setViewMode('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      onSubmitInquiry={handleSubmitInquiry}
    />
  );
}
