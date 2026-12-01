import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  FileText,
  Globe,
  Inbox,
  LayoutGrid,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Type,
} from 'lucide-react';
import { THEME_PRESETS } from '../data/defaultStudioData';
import {
  BodyFontOption,
  DisplayFontOption,
  InquiryStatus,
  JournalPost,
  Language,
  PortfolioCategory,
  PortfolioItem,
  PostStatus,
  RadiusStyle,
  StudioDatabase,
  ThemePresetId,
} from '../types/studio';
import { ImagePickerField } from './ImagePickerField';
import { StudioImage } from './StudioImage';

interface AdminDashboardProps {
  db: StudioDatabase;
  lang: Language;
  saving: boolean;
  saveStatusMessage: string | null;
  onToggleLang: () => void;
  onUpdateDb: (updater: (prev: StudioDatabase) => StudioDatabase) => void;
  onSaveToServer: () => Promise<void>;
  onResetDefaults: () => Promise<void>;
  onExitAdmin: () => void;
}

type AdminTab = 'posts' | 'portfolio' | 'content' | 'theme' | 'inquiries';

const DISPLAY_FONTS: { value: DisplayFontOption; label: string }[] = [
  { value: 'Outfit', label: 'Outfit (Geometric Sans)' },
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans (Modern Studio)' },
  { value: 'Bricolage Grotesque', label: 'Bricolage Grotesque (Expressive)' },
  { value: 'Playfair Display', label: 'Playfair Display (Editorial Serif)' },
  { value: 'Cormorant Garamond', label: 'Cormorant Garamond (Luxury Serif)' },
];

const BODY_FONTS: { value: BodyFontOption; label: string }[] = [
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans + Noto Sans KR' },
  { value: 'DM Sans', label: 'DM Sans + Noto Sans KR' },
  { value: 'Noto Sans KR', label: 'Noto Sans KR (Korean Primary)' },
  { value: 'Noto Serif KR', label: 'Noto Serif KR (Editorial)' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  db,
  lang,
  saving,
  saveStatusMessage,
  onToggleLang,
  onUpdateDb,
  onSaveToServer,
  onResetDefaults,
  onExitAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('posts');
  const [postFilter, setPostFilter] = useState<'all' | PostStatus>('all');
  const [postSearch, setPostSearch] = useState('');
  const [selectedPostId, setSelectedPostId] = useState<string>(db.posts[0]?.id || '');
  const [selectedWorkId, setSelectedWorkId] = useState<string>(db.portfolio[0]?.id || '');
  const [inquiryFilter, setInquiryFilter] = useState<'all' | InquiryStatus>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const isKo = lang === 'ko';

  const filteredPosts = useMemo(() => {
    return db.posts.filter((post) => {
      const matchesStatus = postFilter === 'all' || post.status === postFilter;
      const q = postSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.ko.toLowerCase().includes(q) ||
        post.title.en.toLowerCase().includes(q) ||
        post.category.ko.toLowerCase().includes(q) ||
        post.category.en.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [db.posts, postFilter, postSearch]);

  const activePost = useMemo(
    () => db.posts.find((p) => p.id === selectedPostId) || db.posts[0] || null,
    [db.posts, selectedPostId]
  );

  const activeWork = useMemo(
    () => db.portfolio.find((w) => w.id === selectedWorkId) || db.portfolio[0] || null,
    [db.portfolio, selectedWorkId]
  );

  const filteredInquiries = useMemo(() => {
    if (inquiryFilter === 'all') return db.inquiries;
    return db.inquiries.filter((inq) => inq.status === inquiryFilter);
  }, [db.inquiries, inquiryFilter]);

  const newInquiryCount = useMemo(
    () => db.inquiries.filter((i) => i.status === 'new').length,
    [db.inquiries]
  );

  // Handlers for Posts
  const handleCreatePost = () => {
    const newId = `post-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);
    const newPost: JournalPost = {
      id: newId,
      title: {
        ko: '새 스튜디오 아티클 제목',
        en: 'Untitled Studio Article',
      },
      excerpt: {
        ko: '아티클 요약문을 입력하세요.',
        en: 'Write a concise summary for this article.',
      },
      content: {
        ko: '여기에 본문 내용을 자유롭게 작성하세요. 문단 구분을 위해 줄바꿈을 사용할 수 있습니다.',
        en: 'Write the full editorial prose here. Line breaks are preserved cleanly on the public article reader.',
      },
      category: { ko: '인허가 컨설팅', en: 'Regulatory' },
      author: { ko: '(주)힐텍메드 컨설팅팀', en: 'Healtechmed Advisory' },
      publishedAt: today,
      readTime: { ko: '3분 읽기', en: '3 min read' },
      coverImage: 'svg:dental-cbct',
      status: 'published',
    };
    onUpdateDb((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }));
    setSelectedPostId(newId);
    setPostFilter('all');
  };

  const handleUpdatePost = (postId: string, patch: Partial<JournalPost>) => {
    onUpdateDb((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, ...patch } : p)),
    }));
  };

  const handleDeletePost = (postId: string) => {
    onUpdateDb((prev) => {
      const remaining = prev.posts.filter((p) => p.id !== postId);
      if (selectedPostId === postId) {
        setSelectedPostId(remaining[0]?.id || '');
      }
      return { ...prev, posts: remaining };
    });
  };

  // Handlers for Portfolio
  const handleCreateWork = () => {
    const newId = `work-${Date.now()}`;
    const newWork: PortfolioItem = {
      id: newId,
      category: 'implant',
      client: 'Healtechmed Clinical',
      year: '2026',
      title: {
        ko: '신규 메디칼 · 치과용 의료기기 솔루션',
        en: 'New Medical & Dental Device Solution',
      },
      summary: {
        ko: '장비 특징, 임상 적용 범위 및 인허가 사양을 입력하세요.',
        en: 'Describe device specifications, clinical applications, and regulatory status.',
      },
      specs: {
        ko: '주요 규격 및 인증 정보를 입력하세요.',
        en: 'Enter key technical specifications and certifications.',
      },
      outcome: {
        ko: 'MFDS · CE MDR 인증 및 국내외 병의원 공급',
        en: 'MFDS & CE MDR Certified Supply',
      },
      image: 'svg:dental-implant',
      imageBgLight: false,
      featured: false,
    };
    onUpdateDb((prev) => ({
      ...prev,
      portfolio: [newWork, ...prev.portfolio],
    }));
    setSelectedWorkId(newId);
  };

  const handleUpdateWork = (workId: string, patch: Partial<PortfolioItem>) => {
    onUpdateDb((prev) => ({
      ...prev,
      portfolio: prev.portfolio.map((w) => (w.id === workId ? { ...w, ...patch } : w)),
    }));
  };

  const handleDeleteWork = (workId: string) => {
    onUpdateDb((prev) => {
      const remaining = prev.portfolio.filter((w) => w.id !== workId);
      if (selectedWorkId === workId) {
        setSelectedWorkId(remaining[0]?.id || '');
      }
      return { ...prev, portfolio: remaining };
    });
  };

  // Handlers for Theme
  const handleSelectPreset = (presetId: ThemePresetId) => {
    const preset = THEME_PRESETS[presetId];
    if (!preset) return;
    onUpdateDb((prev) => ({
      ...prev,
      theme: { ...preset.settings },
    }));
  };

  const tabMeta: { id: AdminTab; labelKo: string; labelEn: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'posts', labelKo: '게시글 관리', labelEn: 'Insights & Posts', icon: <FileText className="w-4 h-4" /> },
    { id: 'portfolio', labelKo: '취급 품목 관리', labelEn: 'Devices & Solutions', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'content', labelKo: '텍스트 · 로고 편집', labelEn: 'Site Content & Logo', icon: <Type className="w-4 h-4" /> },
    { id: 'theme', labelKo: '테마 · 색상 · 폰트', labelEn: 'Theme & Design', icon: <Palette className="w-4 h-4" /> },
    {
      id: 'inquiries',
      labelKo: '상담 · 견적 문의함',
      labelEn: 'Inquiries',
      icon: <Inbox className="w-4 h-4" />,
      badge: newInquiryCount > 0 ? newInquiryCount : undefined,
    },
  ];

  const activeTabInfo = tabMeta.find((t) => t.id === activeTab);

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{
        backgroundColor: 'var(--studio-bg)',
        color: 'var(--studio-text)',
      }}
    >
      {/* Left Sidebar (260px on desktop) */}
      <aside
        className="w-full lg:w-[260px] shrink-0 flex flex-col justify-between"
        style={{
          backgroundColor: 'var(--studio-surface)',
          borderRight: '1px solid var(--studio-border)',
          borderBottom: '1px solid var(--studio-border)',
        }}
      >
        <div>
          <div
            className="h-16 px-5 flex items-center justify-between"
            style={{ borderBottom: '1px solid var(--studio-border)' }}
          >
            <span className="font-display font-bold text-base tracking-tight whitespace-nowrap">
              {db.site.brandName[lang]} CMS
            </span>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1 text-xs font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              style={{ color: 'var(--studio-accent)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isKo ? '사이트 보기' : 'Live Site'}
            </button>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {tabMeta.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
                  style={{
                    backgroundColor: isActive
                      ? 'color-mix(in srgb, var(--studio-accent) 16%, transparent)'
                      : 'transparent',
                    color: isActive ? 'var(--studio-text)' : 'var(--studio-muted)',
                    borderRadius: '8px',
                    border: isActive
                      ? '1px solid color-mix(in srgb, var(--studio-accent) 40%, transparent)'
                      : '1px solid transparent',
                  }}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span style={{ color: isActive ? 'var(--studio-accent)' : 'var(--studio-muted)' }}>
                      {tab.icon}
                    </span>
                    <span>{isKo ? tab.labelKo : tab.labelEn}</span>
                  </span>
                  {tab.badge !== undefined && (
                    <span
                      className="font-mono-tabular text-[11px] font-semibold"
                      style={{ color: 'var(--studio-accent)' }}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div
          className="hidden lg:block p-4 space-y-2"
          style={{ borderTop: '1px solid var(--studio-border)' }}
        >
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium cursor-pointer transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'var(--studio-bg)',
                border: '1px solid var(--studio-border)',
                borderRadius: '8px',
                color: 'var(--studio-muted)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isKo ? '기본 샘플로 초기화' : 'Reset to Sample Data'}
            </button>
          ) : (
            <div
              className="p-3 space-y-2 text-xs"
              style={{
                backgroundColor: 'var(--studio-bg)',
                border: '1px solid var(--studio-border)',
                borderRadius: '8px',
              }}
            >
              <p style={{ color: 'var(--studio-text)' }}>
                {isKo ? '모든 수정사항을 초기화할까요?' : 'Restore default sample data?'}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await onResetDefaults();
                    setConfirmReset(false);
                  }}
                  className="flex-1 py-1.5 font-semibold text-white bg-red-600 rounded cursor-pointer"
                >
                  {isKo ? '초기화' : 'Confirm'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-1.5 rounded cursor-pointer"
                  style={{
                    border: '1px solid var(--studio-border)',
                    color: 'var(--studio-text)',
                  }}
                >
                  {isKo ? '취소' : 'Cancel'}
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Action Bar */}
        <header
          className="h-16 px-6 flex items-center justify-between gap-4 shrink-0"
          style={{
            backgroundColor: 'var(--studio-surface)',
            borderBottom: '1px solid var(--studio-border)',
          }}
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
            <span style={{ color: 'var(--studio-muted)' }}>{db.site.brandName[lang]}</span>
            <span style={{ color: 'var(--studio-muted)' }}>/</span>
            <span className="font-semibold truncate" style={{ color: 'var(--studio-text)' }}>
              {isKo ? activeTabInfo?.labelKo : activeTabInfo?.labelEn}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {saveStatusMessage && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 whitespace-nowrap">
                <Check className="w-3.5 h-3.5" />
                {saveStatusMessage}
              </span>
            )}

            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--studio-bg)',
                border: '1px solid var(--studio-border)',
                borderRadius: '8px',
                color: 'var(--studio-text)',
              }}
            >
              <Globe className="w-3.5 h-3.5" style={{ color: 'var(--studio-accent)' }} />
              {isKo ? 'EN' : '한국어'}
            </button>

            <button
              type="button"
              onClick={onSaveToServer}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              style={{
                backgroundColor: 'var(--studio-accent)',
                color: 'var(--studio-accent-contrast)',
                borderRadius: '8px',
              }}
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? (isKo ? '저장 중...' : 'Saving...') : isKo ? '변경사항 저장' : 'Save Changes'}
            </button>
          </div>
        </header>

        {/* Tab Workspace Content */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {/* TAB 1: POSTS & JOURNAL */}
          {activeTab === 'posts' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search
                      className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'var(--studio-muted)' }}
                    />
                    <input
                      type="text"
                      value={postSearch}
                      onChange={(e) => setPostSearch(e.target.value)}
                      placeholder={isKo ? '게시글 검색...' : 'Search articles...'}
                      className="pl-9 pr-3 py-2 text-xs w-56 focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div
                    className="inline-flex p-1"
                    style={{
                      backgroundColor: 'var(--studio-surface)',
                      border: '1px solid var(--studio-border)',
                      borderRadius: '8px',
                    }}
                  >
                    {(['all', 'published', 'draft'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setPostFilter(status)}
                        className="px-3 py-1 text-xs font-medium rounded cursor-pointer whitespace-nowrap"
                        style={{
                          backgroundColor: postFilter === status ? 'var(--studio-accent)' : 'transparent',
                          color: postFilter === status ? 'var(--studio-accent-contrast)' : 'var(--studio-muted)',
                        }}
                      >
                        {status === 'all'
                          ? isKo ? '전체' : 'All'
                          : status === 'published'
                          ? isKo ? '발행됨' : 'Published'
                          : isKo ? '초안' : 'Draft'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCreatePost}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                  style={{
                    backgroundColor: 'var(--studio-accent)',
                    color: 'var(--studio-accent-contrast)',
                    borderRadius: '8px',
                  }}
                >
                  <Plus className="w-4 h-4" />
                  {isKo ? '새 게시글 작성' : 'New Post'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Post List */}
                <div
                  className="lg:col-span-4 overflow-hidden"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: '10px',
                  }}
                >
                  {filteredPosts.length === 0 ? (
                    <div className="p-6 text-center text-xs" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '조건에 맞는 게시글이 없습니다.' : 'No posts match your filter.'}
                    </div>
                  ) : (
                    <div className="divide-y" style={{ borderColor: 'var(--studio-border)' }}>
                      {filteredPosts.map((post) => {
                        const selected = activePost?.id === post.id;
                        return (
                          <button
                            key={post.id}
                            type="button"
                            onClick={() => setSelectedPostId(post.id)}
                            className="w-full text-left p-4 transition-colors cursor-pointer block"
                            style={{
                              backgroundColor: selected
                                ? 'color-mix(in srgb, var(--studio-accent) 12%, transparent)'
                                : 'transparent',
                              borderBottom: '1px solid var(--studio-border)',
                            }}
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                              <span
                                style={{
                                  color: post.status === 'published' ? '#10B981' : '#F59E0B',
                                }}
                              >
                                {post.status === 'published'
                                  ? isKo ? '발행됨' : 'Published'
                                  : isKo ? '초안' : 'Draft'}
                              </span>
                              <span className="font-mono-tabular" style={{ color: 'var(--studio-muted)' }}>
                                {post.publishedAt}
                              </span>
                            </div>
                            <div className="text-sm font-medium line-clamp-2" style={{ color: 'var(--studio-text)' }}>
                              {post.title[lang]}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Post Editor */}
                <div className="lg:col-span-8">
                  {activePost ? (
                    <div
                      className="p-6 space-y-5"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '10px',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4" style={{ borderBottom: '1px solid var(--studio-border)' }}>
                        <div className="flex items-center gap-3">
                          <label className="text-xs font-medium" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '게시 상태' : 'Status'}
                          </label>
                          <select
                            value={activePost.status}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, { status: e.target.value as PostStatus })
                            }
                            className="px-3 py-1.5 text-xs font-medium focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          >
                            <option value="published">{isKo ? '발행됨 (사이트 노출)' : 'Published (Live)'}</option>
                            <option value="draft">{isKo ? '초안 (비공개)' : 'Draft (Hidden)'}</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeletePost(activePost.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 cursor-pointer"
                          style={{
                            border: '1px solid var(--studio-border)',
                            borderRadius: '8px',
                          }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {isKo ? '삭제' : 'Delete'}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '제목 (한국어)' : 'Title (Korean)'}
                          </label>
                          <input
                            type="text"
                            value={activePost.title.ko}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                title: { ...activePost.title, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm focus:outline-none"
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
                            {isKo ? '제목 (English)' : 'Title (English)'}
                          </label>
                          <input
                            type="text"
                            value={activePost.title.en}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                title: { ...activePost.title, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm focus:outline-none"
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
                            {isKo ? '카테고리 (KO / EN)' : 'Category (KO / EN)'}
                          </label>
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={activePost.category.ko}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, {
                                  category: { ...activePost.category, ko: e.target.value },
                                })
                              }
                              placeholder="한국어"
                              className="w-full px-3 py-1.5 text-xs focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                            <input
                              type="text"
                              value={activePost.category.en}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, {
                                  category: { ...activePost.category, en: e.target.value },
                                })
                              }
                              placeholder="English"
                              className="w-full px-3 py-1.5 text-xs focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '작성자 (KO / EN)' : 'Author (KO / EN)'}
                          </label>
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={activePost.author.ko}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, {
                                  author: { ...activePost.author, ko: e.target.value },
                                })
                              }
                              className="w-full px-3 py-1.5 text-xs focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                            <input
                              type="text"
                              value={activePost.author.en}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, {
                                  author: { ...activePost.author, en: e.target.value },
                                })
                              }
                              className="w-full px-3 py-1.5 text-xs focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '발행일 & 읽기 시간' : 'Date & Read Time'}
                          </label>
                          <div className="space-y-2">
                            <input
                              type="date"
                              value={activePost.publishedAt}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, { publishedAt: e.target.value })
                              }
                              className="w-full px-3 py-1.5 text-xs font-mono-tabular focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                            <input
                              type="text"
                              value={activePost.readTime[lang]}
                              onChange={(e) =>
                                handleUpdatePost(activePost.id, {
                                  readTime: { ...activePost.readTime, [lang]: e.target.value },
                                })
                              }
                              className="w-full px-3 py-1.5 text-xs focus:outline-none"
                              style={{
                                backgroundColor: 'var(--studio-bg)',
                                border: '1px solid var(--studio-border)',
                                borderRadius: '8px',
                                color: 'var(--studio-text)',
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <ImagePickerField
                        label={isKo ? '커버 이미지' : 'Cover Image'}
                        value={activePost.coverImage}
                        onChange={(url) => handleUpdatePost(activePost.id, { coverImage: url })}
                        lang={lang}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '요약문 (한국어)' : 'Excerpt (Korean)'}
                          </label>
                          <textarea
                            rows={2}
                            value={activePost.excerpt.ko}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                excerpt: { ...activePost.excerpt, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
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
                            {isKo ? '요약문 (English)' : 'Excerpt (English)'}
                          </label>
                          <textarea
                            rows={2}
                            value={activePost.excerpt.en}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                excerpt: { ...activePost.excerpt, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '본문 내용 (한국어)' : 'Article Content (Korean)'}
                          </label>
                          <textarea
                            rows={8}
                            value={activePost.content.ko}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                content: { ...activePost.content, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs leading-relaxed focus:outline-none"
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
                            {isKo ? '본문 내용 (English)' : 'Article Content (English)'}
                          </label>
                          <textarea
                            rows={8}
                            value={activePost.content.en}
                            onChange={(e) =>
                              handleUpdatePost(activePost.id, {
                                content: { ...activePost.content, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs leading-relaxed focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="p-8 text-center text-sm"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '10px',
                        color: 'var(--studio-muted)',
                      }}
                    >
                      {isKo ? '왼쪽 목록에서 게시글을 선택하거나 새 게시글을 작성하세요.' : 'Select a post or create a new one.'}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PORTFOLIO WORKS */}
          {activeTab === 'portfolio' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm" style={{ color: 'var(--studio-muted)' }}>
                  {isKo
                    ? '로고 디자인, 웹사이트, 브랜드 시스템 포트폴리오를 추가하고 이미지를 자유롭게 교체하세요.'
                    : 'Manage logo, web design, and branding case studies displayed in Selected Works.'}
                </p>
                <button
                  type="button"
                  onClick={handleCreateWork}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--studio-accent)',
                    color: 'var(--studio-accent-contrast)',
                    borderRadius: '8px',
                  }}
                >
                  <Plus className="w-4 h-4" />
                  {isKo ? '새 프로젝트 추가' : 'Add Project'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div
                  className="lg:col-span-4 overflow-hidden"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: '10px',
                  }}
                >
                  {db.portfolio.map((work) => {
                    const selected = activeWork?.id === work.id;
                    return (
                      <button
                        key={work.id}
                        type="button"
                        onClick={() => setSelectedWorkId(work.id)}
                        className="w-full text-left p-3.5 flex items-center gap-3 cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? 'color-mix(in srgb, var(--studio-accent) 12%, transparent)'
                            : 'transparent',
                          borderBottom: '1px solid var(--studio-border)',
                        }}
                      >
                        <div className="w-14 h-11 shrink-0 overflow-hidden rounded">
                          <StudioImage
                            src={work.image}
                            alt={work.client}
                            lightFrame={Boolean(work.imageBgLight)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-mono-tabular" style={{ color: 'var(--studio-muted)' }}>
                            {work.client} · {work.year}
                          </div>
                          <div className="text-sm font-medium truncate" style={{ color: 'var(--studio-text)' }}>
                            {work.title[lang]}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-8">
                  {activeWork && (
                    <div
                      className="p-6 space-y-5"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '10px',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4" style={{ borderBottom: '1px solid var(--studio-border)' }}>
                        <div className="flex items-center gap-3">
                          <select
                            value={activeWork.category}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                category: e.target.value as PortfolioCategory,
                              })
                            }
                            className="px-3 py-1.5 text-xs font-medium focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          >
                            <option value="implant">{isKo ? '임플란트 · 부자재' : 'Implants & Accessories'}</option>
                            <option value="digital">{isKo ? 'CBCT · CAD/CAM · AI SW' : '3D CBCT & CAD/CAM AI'}</option>
                            <option value="sterilization">{isKo ? '구강센서 소독기 SAFE-D' : 'SAFE-D Sterilizer'}</option>
                            <option value="xray">{isKo ? '포터블 엑스레이' : 'Portable X-Ray'}</option>
                          </select>

                          <label className="inline-flex items-center gap-2 text-xs cursor-pointer" style={{ color: 'var(--studio-text)' }}>
                            <input
                              type="checkbox"
                              checked={Boolean(activeWork.imageBgLight)}
                              onChange={(e) =>
                                handleUpdateWork(activeWork.id, { imageBgLight: e.target.checked })
                              }
                            />
                            {isKo ? '화이트 로고 프레임 적용' : 'White Logo Frame'}
                          </label>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteWork(activeWork.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-400 cursor-pointer"
                          style={{ border: '1px solid var(--studio-border)', borderRadius: '8px' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {isKo ? '삭제' : 'Delete'}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '클라이언트명' : 'Client Name'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.client}
                            onChange={(e) => handleUpdateWork(activeWork.id, { client: e.target.value })}
                            className="w-full px-3 py-2 text-sm focus:outline-none"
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
                            {isKo ? '제작 연도' : 'Year'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.year}
                            onChange={(e) => handleUpdateWork(activeWork.id, { year: e.target.value })}
                            className="w-full px-3 py-2 text-sm font-mono-tabular focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '프로젝트명 (한국어)' : 'Project Title (Korean)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.title.ko}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                title: { ...activeWork.title, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm focus:outline-none"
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
                            {isKo ? '프로젝트명 (English)' : 'Project Title (English)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.title.en}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                title: { ...activeWork.title, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <ImagePickerField
                        label={isKo ? '프로젝트 이미지' : 'Project Image'}
                        value={activeWork.image}
                        onChange={(url) => handleUpdateWork(activeWork.id, { image: url })}
                        lang={lang}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '상세 설명 (한국어)' : 'Summary (Korean)'}
                          </label>
                          <textarea
                            rows={3}
                            value={activeWork.summary.ko}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                summary: { ...activeWork.summary, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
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
                            {isKo ? '상세 설명 (English)' : 'Summary (English)'}
                          </label>
                          <textarea
                            rows={3}
                            value={activeWork.summary.en}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                summary: { ...activeWork.summary, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '상세 사양 (한국어)' : 'Technical Specs (Korean)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.specs?.ko || ''}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                specs: { ko: e.target.value, en: activeWork.specs?.en || '' },
                              })
                            }
                            className="w-full px-3 py-2 text-xs font-mono-tabular focus:outline-none"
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
                            {isKo ? '상세 사양 (English)' : 'Technical Specs (English)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.specs?.en || ''}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                specs: { ko: activeWork.specs?.ko || '', en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs font-mono-tabular focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                            {isKo ? '주요 성과 (한국어)' : 'Outcome (Korean)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.outcome.ko}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                outcome: { ...activeWork.outcome, ko: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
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
                            {isKo ? '주요 성과 (English)' : 'Outcome (English)'}
                          </label>
                          <input
                            type="text"
                            value={activeWork.outcome.en}
                            onChange={(e) =>
                              handleUpdateWork(activeWork.id, {
                                outcome: { ...activeWork.outcome, en: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-xs focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '8px',
                              color: 'var(--studio-text)',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SITE CONTENT & COPY */}
          {activeTab === 'content' && (
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Brand & Hero Section */}
              <div
                className="p-6 space-y-5"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '브랜드명 & 히어로 섹션' : 'Brand Name & Hero Section'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '브랜드명 (한국어)' : 'Brand Name (KO)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.brandName.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            brandName: { ...prev.site.brandName, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '브랜드명 (English)' : 'Brand Name (EN)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.brandName.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            brandName: { ...prev.site.brandName, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '히어로 키커 (한국어)' : 'Hero Kicker (KO)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.heroKicker.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroKicker: { ...prev.site.heroKicker, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '히어로 키커 (English)' : 'Hero Kicker (EN)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.heroKicker.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroKicker: { ...prev.site.heroKicker, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '메인 헤드라인 (한국어)' : 'Hero Headline (KO)'}
                    </label>
                    <textarea
                      rows={2}
                      value={db.site.heroHeadline.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroHeadline: { ...prev.site.heroHeadline, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '메인 헤드라인 (English)' : 'Hero Headline (EN)'}
                    </label>
                    <textarea
                      rows={2}
                      value={db.site.heroHeadline.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroHeadline: { ...prev.site.heroHeadline, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '서브 설명 (한국어)' : 'Hero Subheadline (KO)'}
                    </label>
                    <textarea
                      rows={3}
                      value={db.site.heroSubheadline.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroSubheadline: { ...prev.site.heroSubheadline, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '서브 설명 (English)' : 'Hero Subheadline (EN)'}
                    </label>
                    <textarea
                      rows={3}
                      value={db.site.heroSubheadline.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            heroSubheadline: { ...prev.site.heroSubheadline, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>

                <ImagePickerField
                  label={isKo ? '회사 공식 로고 이미지 (헤더 · 푸터)' : 'Company Official Logo (Header & Footer)'}
                  value={db.site.logoUrl}
                  onChange={(url) =>
                    onUpdateDb((prev) => ({
                      ...prev,
                      site: { ...prev.site, logoUrl: url },
                    }))
                  }
                  lang={lang}
                />

                <ImagePickerField
                  label={isKo ? '히어로 메인 이미지' : 'Hero Showcase Image'}
                  value={db.site.heroImage}
                  onChange={(url) =>
                    onUpdateDb((prev) => ({
                      ...prev,
                      site: { ...prev.site, heroImage: url },
                    }))
                  }
                  lang={lang}
                />
              </div>

              {/* Company Profile Editor */}
              <div
                className="p-6 space-y-5"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '회사 소개서 콘텐츠 편집' : 'Company Profile Page Content'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '기업 슬로건 (한국어)' : 'Company Slogan (KO)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.companySlogan.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companySlogan: { ...prev.site.companySlogan, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '기업 슬로건 (English)' : 'Company Slogan (EN)'}
                    </label>
                    <input
                      type="text"
                      value={db.site.companySlogan.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companySlogan: { ...prev.site.companySlogan, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '기업 아이덴티티 소개 (한국어)' : 'Company Identity Body (KO)'}
                    </label>
                    <textarea
                      rows={3}
                      value={db.site.companyIdentityBody.ko}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companyIdentityBody: { ...prev.site.companyIdentityBody, ko: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '기업 아이덴티티 소개 (English)' : 'Company Identity Body (EN)'}
                    </label>
                    <textarea
                      rows={3}
                      value={db.site.companyIdentityBody.en}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companyIdentityBody: { ...prev.site.companyIdentityBody, en: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '비전 (Vision)' : 'Vision'} ({lang.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={db.site.companyVision[lang]}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companyVision: { ...prev.site.companyVision, [lang]: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '미션 (Mission)' : 'Mission'} ({lang.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={db.site.companyMission[lang]}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: {
                            ...prev.site,
                            companyMission: { ...prev.site.companyMission, [lang]: e.target.value },
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* KPI Metrics Editor */}
              <div
                className="p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '핵심 성과 지표 (4개)' : 'Studio Metrics Strip'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {db.site.metrics.map((m, idx) => (
                    <div
                      key={m.id}
                      className="p-3.5 space-y-2.5"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                      }}
                    >
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) => {
                          const next = [...db.site.metrics];
                          next[idx] = { ...m, value: e.target.value };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, metrics: next } }));
                        }}
                        className="w-full px-2.5 py-1.5 text-sm font-mono-tabular font-semibold focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                      <input
                        type="text"
                        value={m.label.ko}
                        onChange={(e) => {
                          const next = [...db.site.metrics];
                          next[idx] = { ...m, label: { ...m.label, ko: e.target.value } };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, metrics: next } }));
                        }}
                        placeholder="한국어 라벨"
                        className="w-full px-2.5 py-1 text-xs focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                      <input
                        type="text"
                        value={m.label.en}
                        onChange={(e) => {
                          const next = [...db.site.metrics];
                          next[idx] = { ...m, label: { ...m.label, en: e.target.value } };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, metrics: next } }));
                        }}
                        placeholder="English label"
                        className="w-full px-2.5 py-1 text-xs focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Services Editor */}
              <div
                className="p-6 space-y-5"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '서비스 안내 (01–04)' : 'Studio Services (01–04)'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {db.site.services.map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="p-4 space-y-3"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                      }}
                    >
                      <div className="text-xs font-mono-tabular font-semibold" style={{ color: 'var(--studio-accent)' }}>
                        {srv.index}
                      </div>
                      <input
                        type="text"
                        value={srv.title.ko}
                        onChange={(e) => {
                          const next = [...db.site.services];
                          next[idx] = { ...srv, title: { ...srv.title, ko: e.target.value } };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, services: next } }));
                        }}
                        placeholder="서비스명 (KO)"
                        className="w-full px-3 py-1.5 text-xs font-medium focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                      <input
                        type="text"
                        value={srv.title.en}
                        onChange={(e) => {
                          const next = [...db.site.services];
                          next[idx] = { ...srv, title: { ...srv.title, en: e.target.value } };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, services: next } }));
                        }}
                        placeholder="Service Title (EN)"
                        className="w-full px-3 py-1.5 text-xs font-medium focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                      <textarea
                        rows={2}
                        value={srv.description[lang]}
                        onChange={(e) => {
                          const next = [...db.site.services];
                          next[idx] = {
                            ...srv,
                            description: { ...srv.description, [lang]: e.target.value },
                          };
                          onUpdateDb((prev) => ({ ...prev, site: { ...prev.site, services: next } }));
                        }}
                        className="w-full px-3 py-1.5 text-xs focus:outline-none"
                        style={{
                          backgroundColor: 'var(--studio-surface)',
                          border: '1px solid var(--studio-border)',
                          borderRadius: '6px',
                          color: 'var(--studio-text)',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Email & Formspree Integration */}
              <div
                className="p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '공식 문의 이메일 & Formspree 데이터 수집' : 'Official Contact Email & Formspree'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      value={db.site.contactEmail}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: { ...prev.site, contactEmail: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? 'Formspree 수집 URL' : 'Formspree Endpoint URL'}
                    </label>
                    <input
                      type="url"
                      value={db.site.formspreeEndpoint}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          site: { ...prev.site, formspreeEndpoint: e.target.value },
                        }))
                      }
                      placeholder="https://formspree.io/f/..."
                      className="w-full px-3 py-2 text-xs font-mono-tabular focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: THEME, COLORS & FONTS */}
          {activeTab === 'theme' && (
            <div className="max-w-5xl mx-auto space-y-8">
              {/* Theme Presets */}
              <div
                className="p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '원클릭 테마 프리셋' : 'One-Click Theme Presets'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((presetKey) => {
                    const preset = THEME_PRESETS[presetKey];
                    const isActive = db.theme.presetId === presetKey;
                    return (
                      <button
                        key={presetKey}
                        type="button"
                        onClick={() => handleSelectPreset(presetKey)}
                        className="p-4 text-left space-y-3 transition-transform hover:-translate-y-0.5 cursor-pointer"
                        style={{
                          backgroundColor: preset.settings.bgColor,
                          color: preset.settings.textColor,
                          border: isActive
                            ? `2px solid ${preset.settings.accentColor}`
                            : `1px solid ${preset.settings.borderColor}`,
                          borderRadius: '10px',
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: preset.settings.bgColor, border: `1px solid ${preset.settings.borderColor}` }}
                          />
                          <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: preset.settings.surfaceColor }}
                          />
                          <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: preset.settings.accentColor }}
                          />
                        </div>
                        <div className="text-xs font-semibold">
                          {isKo ? preset.nameKo : preset.nameEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Colors */}
              <div
                className="p-6 space-y-5"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '커스텀 컬러 팔레트' : 'Custom Color Tokens'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { key: 'bgColor' as const, labelKo: '배경 색상 (Background)', labelEn: 'Background Canvas' },
                    { key: 'surfaceColor' as const, labelKo: '카드/서피스 색상', labelEn: 'Surface Container' },
                    { key: 'borderColor' as const, labelKo: '보더 라인 색상', labelEn: 'Hairline Border' },
                    { key: 'textColor' as const, labelKo: '기본 텍스트 색상', labelEn: 'Primary Text' },
                    { key: 'mutedTextColor' as const, labelKo: '보조 텍스트 색상', labelEn: 'Muted Text' },
                    { key: 'accentColor' as const, labelKo: '포인트 컬러 (오렌지)', labelEn: 'Primary Accent Color' },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="p-3.5 flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate" style={{ color: 'var(--studio-text)' }}>
                          {isKo ? item.labelKo : item.labelEn}
                        </div>
                        <input
                          type="text"
                          value={db.theme[item.key]}
                          onChange={(e) =>
                            onUpdateDb((prev) => ({
                              ...prev,
                              theme: { ...prev.theme, [item.key]: e.target.value },
                            }))
                          }
                          className="mt-1 w-24 text-xs font-mono-tabular bg-transparent focus:outline-none"
                          style={{ color: 'var(--studio-muted)' }}
                        />
                      </div>
                      <input
                        type="color"
                        value={db.theme[item.key]}
                        onChange={(e) =>
                          onUpdateDb((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, [item.key]: e.target.value },
                          }))
                        }
                        className="w-10 h-10 rounded cursor-pointer bg-transparent border-0"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography & Radius */}
              <div
                className="p-6 space-y-5"
                style={{
                  backgroundColor: 'var(--studio-surface)',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                }}
              >
                <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--studio-text)' }}>
                  {isKo ? '타이포그래피 & 모서리 스타일' : 'Typography & Corner Radius'}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '제목 폰트 (Display Font)' : 'Display Font'}
                    </label>
                    <select
                      value={db.theme.displayFont}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, displayFont: e.target.value as DisplayFontOption },
                        }))
                      }
                      className="w-full px-3 py-2.5 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    >
                      {DISPLAY_FONTS.map((f) => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '본문 폰트 (Body Font)' : 'Body Font'}
                    </label>
                    <select
                      value={db.theme.bodyFont}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, bodyFont: e.target.value as BodyFontOption },
                        }))
                      }
                      className="w-full px-3 py-2.5 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    >
                      {BODY_FONTS.map((f) => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--studio-muted)' }}>
                      {isKo ? '카드 모서리 곡률' : 'Corner Radius'}
                    </label>
                    <select
                      value={db.theme.radiusStyle}
                      onChange={(e) =>
                        onUpdateDb((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, radiusStyle: e.target.value as RadiusStyle },
                        }))
                      }
                      className="w-full px-3 py-2.5 text-xs focus:outline-none"
                      style={{
                        backgroundColor: 'var(--studio-bg)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '8px',
                        color: 'var(--studio-text)',
                      }}
                    >
                      <option value="sharp">{isKo ? '샤프 에디토리얼 (4px)' : 'Sharp Editorial (4px)'}</option>
                      <option value="refined">{isKo ? '리파인드 스튜디오 (12px)' : 'Refined Studio (12px)'}</option>
                      <option value="soft">{isKo ? '소프트 모던 (18px)' : 'Soft Modern (18px)'}</option>
                    </select>
                  </div>
                </div>

                {/* Live Theme Preview Box */}
                <div
                  className="p-6 mt-4 space-y-4"
                  style={{
                    backgroundColor: 'var(--studio-bg)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: 'var(--studio-radius)',
                  }}
                >
                  <div className="text-xs font-medium" style={{ color: 'var(--studio-accent)' }}>
                    {isKo ? '실시간 디자인 미리보기' : 'Live Theme Preview'}
                  </div>
                  <h3 className="font-display text-2xl font-semibold" style={{ color: 'var(--studio-text)' }}>
                    {db.site.brandName[lang]} — {db.site.heroHeadline[lang]}
                  </h3>
                  <p className="text-sm max-w-2xl" style={{ color: 'var(--studio-muted)' }}>
                    {db.site.heroSubheadline[lang]}
                  </p>
                  <button
                    type="button"
                    className="px-5 py-2.5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--studio-accent)',
                      color: 'var(--studio-accent-contrast)',
                      borderRadius: 'var(--studio-radius)',
                    }}
                  >
                    {db.site.heroPrimaryCta[lang]}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INQUIRIES INBOX */}
          {activeTab === 'inquiries' && (
            <div className="max-w-5xl mx-auto space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  className="inline-flex p-1"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: '8px',
                  }}
                >
                  {(['all', 'new', 'reviewed', 'archived'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setInquiryFilter(status)}
                      className="px-3 py-1.5 text-xs font-medium rounded cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: inquiryFilter === status ? 'var(--studio-accent)' : 'transparent',
                        color: inquiryFilter === status ? 'var(--studio-accent-contrast)' : 'var(--studio-muted)',
                      }}
                    >
                      {status === 'all'
                        ? isKo ? '전체' : 'All'
                        : status === 'new'
                        ? isKo ? '신규 문의' : 'New'
                        : status === 'reviewed'
                        ? isKo ? '검토 완료' : 'Reviewed'
                        : isKo ? '보관됨' : 'Archived'}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-mono-tabular" style={{ color: 'var(--studio-muted)' }}>
                  {filteredInquiries.length} {isKo ? '건' : 'items'}
                </span>
              </div>

              {filteredInquiries.length === 0 ? (
                <div
                  className="p-10 text-center text-sm"
                  style={{
                    backgroundColor: 'var(--studio-surface)',
                    border: '1px solid var(--studio-border)',
                    borderRadius: '10px',
                    color: 'var(--studio-muted)',
                  }}
                >
                  {isKo ? '접수된 프로젝트 문의가 없습니다.' : 'No inquiries in this view.'}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-5 space-y-3"
                      style={{
                        backgroundColor: 'var(--studio-surface)',
                        border: '1px solid var(--studio-border)',
                        borderRadius: '10px',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--studio-text)' }}>
                            <span>{inq.name}</span>
                            {inq.company && (
                              <>
                                <span style={{ color: 'var(--studio-muted)' }}>·</span>
                                <span style={{ color: 'var(--studio-muted)' }}>{inq.company}</span>
                              </>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--studio-muted)' }}>
                            <span>{inq.email}</span>
                            <span>·</span>
                            <span>{inq.serviceType}</span>
                            <span>·</span>
                            <span className="font-mono-tabular">{inq.budget}</span>
                            <span>·</span>
                            <span className="font-mono-tabular">{inq.createdAt.slice(0, 10)}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              onUpdateDb((prev) => ({
                                ...prev,
                                inquiries: prev.inquiries.map((item) =>
                                  item.id === inq.id
                                    ? { ...item, status: e.target.value as InquiryStatus }
                                    : item
                                ),
                              }))
                            }
                            className="px-2.5 py-1 text-xs focus:outline-none"
                            style={{
                              backgroundColor: 'var(--studio-bg)',
                              border: '1px solid var(--studio-border)',
                              borderRadius: '6px',
                              color: 'var(--studio-text)',
                            }}
                          >
                            <option value="new">{isKo ? '신규' : 'New'}</option>
                            <option value="reviewed">{isKo ? '검토 완료' : 'Reviewed'}</option>
                            <option value="archived">{isKo ? '보관' : 'Archived'}</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateDb((prev) => ({
                                ...prev,
                                inquiries: prev.inquiries.filter((item) => item.id !== inq.id),
                              }))
                            }
                            className="p-1.5 text-red-400 hover:text-red-300 cursor-pointer"
                            aria-label="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-text)' }}>
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
