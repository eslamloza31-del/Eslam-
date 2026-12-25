import { useEffect, useState, type FormEvent } from 'react';
import { Check, Lock, LogOut, Plus, Save, Trash2, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import type { PortfolioState } from '../lib/portfolioSchema';

type AdminTab =
  | 'branding'
  | 'graphicDesign'
  | 'logoDesign'
  | 'menuDesign'
  | 'flyerDesign'
  | 'about'
  | 'projects'
  | 'reach'
  | 'experience'
  | 'skills'
  | 'education'
  | 'languages'
  | 'contact'
  | 'uxui';

const TAB_LABELS: readonly { id: AdminTab; en: string; ar: string }[] = [
  { id: 'branding', en: 'Branding', ar: 'الهوية البصرية' },
  { id: 'graphicDesign', en: 'Graphic Design', ar: 'التصميم الجرافيكي' },
  { id: 'logoDesign', en: 'Logo Design', ar: 'تصميم الشعارات' },
  { id: 'menuDesign', en: 'Menu Design', ar: 'تصميم المنيوهات' },
  { id: 'flyerDesign', en: 'Flyer Design', ar: 'تصميم الفلايرات' },
  { id: 'uxui', en: 'UX / UI', ar: 'UX / UI' },
  { id: 'about', en: 'About', ar: 'من أنا' },
  { id: 'projects', en: 'Projects', ar: 'المشاريع' },
  { id: 'reach', en: 'Reach', ar: 'الوصول' },
  { id: 'experience', en: 'Experience', ar: 'الخبرات' },
  { id: 'skills', en: 'Skills', ar: 'المهارات' },
  { id: 'education', en: 'Education', ar: 'التعليم' },
  { id: 'languages', en: 'Languages', ar: 'اللغات' },
  { id: 'contact', en: 'Contact', ar: 'التواصل' },
];

const inputClass =
  'w-full border border-[#F2EFE9]/16 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F2EFE9] placeholder:text-[#F2EFE9]/30 focus:border-[#B8A88A] focus:outline-none';
const labelClass = 'block text-[10px] uppercase tracking-[0.22em] text-[#B8A88A] mb-1.5';

function clonePortfolio(state: PortfolioState): PortfolioState {
  return JSON.parse(JSON.stringify(state)) as PortfolioState;
}

export function AdminModal() {
  const { isRtl } = useLanguage();
  const { portfolio, adminOpen, closeAdmin, savePortfolioToBackend } = usePortfolio();

  const [token, setToken] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [usingEnvPasscode, setUsingEnvPasscode] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('branding');
  const [draft, setDraft] = useState<PortfolioState>(() => clonePortfolio(portfolio));
  const [saveBusy, setSaveBusy] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{ kind: 'ok' | 'error'; message: string } | null>(null);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    if (!adminOpen) return;
    setDraft(clonePortfolio(portfolio));
    setSaveStatus(null);
    setAuthError('');

    const controller = new AbortController();
    fetch('/api/auth/status', {
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: { configured?: boolean; authenticated?: boolean; usingEnvPasscode?: boolean }) => {
        setConfigured(Boolean(data.configured));
        setUsingEnvPasscode(Boolean(data.usingEnvPasscode));
        if (!data.authenticated && token) {
          setToken(null);
        }
      })
      .catch(() => {
        setConfigured(false);
      });

    return () => controller.abort();
  }, [adminOpen, portfolio, token]);

  useEffect(() => {
    if (!adminOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAdmin();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [adminOpen, closeAdmin]);

  if (!adminOpen) return null;

  const handleAuthSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError('');

    if (!configured) {
      if (password.length < 6) {
        setAuthError(
          isRtl ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.',
        );
        return;
      }
      if (password !== confirmPassword) {
        setAuthError(isRtl ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint = configured ? '/api/auth/login' : '/api/auth/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !json.token) {
        setAuthError(json.error ?? (isRtl ? 'فشل التحقق.' : 'Authentication failed.'));
        return;
      }
      setToken(json.token);
      setConfigured(true);
      setPassword('');
      setConfirmPassword('');
      setDraft(clonePortfolio(portfolio));
    } catch {
      setAuthError(isRtl ? 'تعذّر الاتصال بالسيرفر.' : 'Could not reach server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setToken(null);
    setSaveStatus(null);
  };

  const handleSave = async () => {
    if (!token) return;
    setSaveBusy(true);
    setSaveStatus(null);
    const result = await savePortfolioToBackend(draft, token);
    setSaveBusy(false);
    if (!result.ok) {
      if (result.status === 401) {
        setToken(null);
      }
      setSaveStatus({ kind: 'error', message: result.error });
      return;
    }
    setDraft(clonePortfolio(result.portfolio));
    setSaveStatus({
      kind: 'ok',
      message: isRtl ? 'تم الحفظ في الباك اند بنجاح.' : 'Saved to backend successfully.',
    });
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    setDraft((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isRtl ? 'إدارة محتوى الباك اند' : 'Backend Content Manager'}
      onClick={closeAdmin}
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#050505]/96 p-4 backdrop-blur-md sm:p-8"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="mx-auto w-full max-w-[1040px] border border-[#F2EFE9]/15 bg-[#0C0C0B] p-6 sm:p-9"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#F2EFE9]/12 pb-5">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
              <Lock size={12} />
              {isRtl ? 'الباك اند — حفظ دائم' : 'Backend — Persistent Storage'}
            </p>
            <h2 className="font-display mt-2 text-2xl sm:text-3xl uppercase text-[#ECE6D8]">
              {isRtl ? 'إدارة محتوى الموقع' : 'Manage Portfolio Content'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {token && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 border border-[#F2EFE9]/18 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/75 transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A] cursor-pointer"
              >
                <LogOut size={12} />
                {isRtl ? 'خروج' : 'Sign Out'}
              </button>
            )}
            <button
              type="button"
              onClick={closeAdmin}
              aria-label={isRtl ? 'إغلاق' : 'Close'}
              className="p-2 text-[#F2EFE9]/75 transition-colors hover:text-[#B8A88A] cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!token ? (
          <form onSubmit={handleAuthSubmit} className="mx-auto max-w-[440px] py-10 space-y-5">
            {configured === null ? (
              <p className="text-center text-sm text-[#F2EFE9]/60">
                {isRtl ? 'جاري التحقق...' : 'Checking server status...'}
              </p>
            ) : (
              <>
                <p className="text-sm font-light leading-relaxed text-[#F2EFE9]/75">
                  {!configured
                    ? isRtl
                      ? 'أنشئ كلمة مرور الإدارة لأول مرة لحماية تعديلات الموقع المحفوظة في الباك اند.'
                      : 'Create your admin password once to protect edits saved in the backend.'
                    : usingEnvPasscode
                      ? isRtl
                        ? 'أدخل رمز الإدارة المضبوط في إعدادات السيرفر.'
                        : 'Enter the admin passcode configured on the server.'
                      : isRtl
                        ? 'أدخل كلمة مرور الإدارة لتعديل البيانات المحفوظة في الباك اند.'
                        : 'Enter your admin password to edit and save backend portfolio data.'}
                </p>

                <div>
                  <label htmlFor="admin-password" className={labelClass}>
                    {isRtl ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={configured ? 'current-password' : 'new-password'}
                    className={inputClass}
                    required
                  />
                </div>

                {!configured && (
                  <div>
                    <label htmlFor="admin-password-confirm" className={labelClass}>
                      {isRtl ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    </label>
                    <input
                      id="admin-password-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      className={inputClass}
                      required
                    />
                  </div>
                )}

                {authError && (
                  <p role="alert" className="text-xs text-red-400">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full border border-[#B8A88A]/70 bg-[#B8A88A]/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#F2EFE9] transition-colors hover:bg-[#B8A88A]/28 disabled:opacity-50 cursor-pointer"
                >
                  {authBusy
                    ? isRtl
                      ? 'جاري المعالجة...'
                      : 'Please wait...'
                    : !configured
                      ? isRtl
                        ? 'حفظ كلمة المرور والدخول'
                        : 'Create Password & Enter'
                      : isRtl
                        ? 'دخول'
                        : 'Sign In'}
                </button>
              </>
            )}
          </form>
        ) : (
          <div className="pt-6">
            {/* Section Tabs */}
            <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2.5 border-b border-[#F2EFE9]/10 pb-3.5">
              {TAB_LABELS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      active
                        ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
                        : 'border-b border-transparent text-[#F2EFE9]/50 hover:text-[#B8A88A]'
                    }`}
                  >
                    {isRtl ? tab.ar : tab.en}
                  </button>
                );
              })}
            </div>

            {/* Active Editor Form */}
            <div className="max-h-[54vh] space-y-6 overflow-y-auto pe-2">
              {activeTab === 'branding' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Project Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.branding.projectTitle.en}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            branding: {
                              ...p.branding,
                              projectTitle: { ...p.branding.projectTitle, en: e.target.value },
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>عنوان المشروع (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.branding.projectTitle.ar}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            branding: {
                              ...p.branding,
                              projectTitle: { ...p.branding.projectTitle, ar: e.target.value },
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Short Description (EN)</label>
                      <textarea
                        rows={3}
                        className={inputClass}
                        value={draft.branding.projectDescription.en}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            branding: {
                              ...p.branding,
                              projectDescription: {
                                ...p.branding.projectDescription,
                                en: e.target.value,
                              },
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>وصف مختصر (AR)</label>
                      <textarea
                        dir="rtl"
                        rows={3}
                        className={inputClass}
                        value={draft.branding.projectDescription.ar}
                        onChange={(e) =>
                          setDraft((p) => ({
                            ...p,
                            branding: {
                              ...p.branding,
                              projectDescription: {
                                ...p.branding.projectDescription,
                                ar: e.target.value,
                              },
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#F2EFE9]/10 pt-4">
                    {draft.branding.images.map((img, iIdx) => (
                      <div key={img.id} className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3">
                        <img
                          src={img.src}
                          alt={img.alt.en}
                          className="aspect-[16/9] w-full bg-[#0C0C0B] object-contain"
                        />
                        <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                          {img.code} — {img.src}
                        </p>
                        {img.title && (
                          <input
                            className={inputClass}
                            placeholder="Title"
                            value={img.title.en}
                            onChange={(e) => {
                              const next = [...draft.branding.images];
                              next[iIdx] = {
                                ...img,
                                title: { en: e.target.value, ar: img.title?.ar ?? e.target.value },
                              };
                              setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                            }}
                          />
                        )}
                        {img.overview && (
                          <div className="grid grid-cols-1 gap-2">
                            <input
                              className={inputClass}
                              placeholder="Overview (EN)"
                              value={img.overview.en}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  overview: { en: e.target.value, ar: img.overview?.ar ?? '' },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                            <input
                              dir="rtl"
                              className={inputClass}
                              placeholder="نظرة عامة (AR)"
                              value={img.overview.ar}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  overview: { en: img.overview?.en ?? '', ar: e.target.value },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                          </div>
                        )}
                        {img.challenge && (
                          <div className="grid grid-cols-1 gap-2">
                            <input
                              className={inputClass}
                              placeholder="Challenge (EN)"
                              value={img.challenge.en}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  challenge: { en: e.target.value, ar: img.challenge?.ar ?? '' },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                            <input
                              dir="rtl"
                              className={inputClass}
                              placeholder="التحدي (AR)"
                              value={img.challenge.ar}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  challenge: { en: img.challenge?.en ?? '', ar: e.target.value },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                          </div>
                        )}
                        {img.solution && (
                          <div className="grid grid-cols-1 gap-2">
                            <input
                              className={inputClass}
                              placeholder="Solution (EN)"
                              value={img.solution.en}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  solution: { en: e.target.value, ar: img.solution?.ar ?? '' },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                            <input
                              dir="rtl"
                              className={inputClass}
                              placeholder="الحل (AR)"
                              value={img.solution.ar}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  solution: { en: img.solution?.en ?? '', ar: e.target.value },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                          </div>
                        )}
                        {img.applications && (
                          <div className="grid grid-cols-1 gap-2">
                            <input
                              className={inputClass}
                              placeholder="Applications (EN)"
                              value={img.applications.en}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  applications: { en: e.target.value, ar: img.applications?.ar ?? '' },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                            <input
                              dir="rtl"
                              className={inputClass}
                              placeholder="التطبيقات (AR)"
                              value={img.applications.ar}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  applications: { en: img.applications?.en ?? '', ar: e.target.value },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                          </div>
                        )}
                        {img.scope && (
                          <div className="grid grid-cols-1 gap-2">
                            <input
                              className={inputClass}
                              placeholder="Scope (EN)"
                              value={img.scope.en}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  scope: { en: e.target.value, ar: img.scope?.ar ?? '' },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                            <input
                              dir="rtl"
                              className={inputClass}
                              placeholder="نطاق العمل (AR)"
                              value={img.scope.ar}
                              onChange={(e) => {
                                const next = [...draft.branding.images];
                                next[iIdx] = {
                                  ...img,
                                  scope: { en: img.scope?.en ?? '', ar: e.target.value },
                                };
                                setDraft((p) => ({ ...p, branding: { ...p.branding, images: next } }));
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'graphicDesign' && draft.graphicDesign && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Section Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.graphicDesign.sectionTitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.graphicDesign
                              ? {
                                  ...p,
                                  graphicDesign: {
                                    ...p.graphicDesign,
                                    sectionTitle: {
                                      ...p.graphicDesign.sectionTitle,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>عنوان القسم (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.graphicDesign.sectionTitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.graphicDesign
                              ? {
                                  ...p,
                                  graphicDesign: {
                                    ...p.graphicDesign,
                                    sectionTitle: {
                                      ...p.graphicDesign.sectionTitle,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#F2EFE9]/10 pt-4 sm:grid-cols-2">
                    {draft.graphicDesign.posters.map((poster, pIdx) => (
                      <div
                        key={poster.id}
                        className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3"
                      >
                        <img
                          src={poster.src}
                          alt={poster.alt.en}
                          className="aspect-[3/4] max-h-48 w-full bg-[#0C0C0B] object-contain"
                        />
                        <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                          {poster.code} — {poster.categoryId}
                        </p>
                        <input
                          className={inputClass}
                          placeholder="Title (EN)"
                          value={poster.title.en}
                          onChange={(e) => {
                            if (!draft.graphicDesign) return;
                            const next = [...draft.graphicDesign.posters];
                            next[pIdx] = {
                              ...poster,
                              title: { ...poster.title, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.graphicDesign
                                ? { ...p, graphicDesign: { ...p.graphicDesign, posters: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          className={inputClass}
                          placeholder="Description (EN)"
                          value={poster.description.en}
                          onChange={(e) => {
                            if (!draft.graphicDesign) return;
                            const next = [...draft.graphicDesign.posters];
                            next[pIdx] = {
                              ...poster,
                              description: { ...poster.description, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.graphicDesign
                                ? { ...p, graphicDesign: { ...p.graphicDesign, posters: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="الوصف (AR)"
                          value={poster.description.ar}
                          onChange={(e) => {
                            if (!draft.graphicDesign) return;
                            const next = [...draft.graphicDesign.posters];
                            next[pIdx] = {
                              ...poster,
                              description: { ...poster.description, ar: e.target.value },
                            };
                            setDraft((p) =>
                              p.graphicDesign
                                ? { ...p, graphicDesign: { ...p.graphicDesign, posters: next } }
                                : p,
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'logoDesign' && draft.logoDesign && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Section Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.logoDesign.sectionTitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.logoDesign
                              ? {
                                  ...p,
                                  logoDesign: {
                                    ...p.logoDesign,
                                    sectionTitle: {
                                      ...p.logoDesign.sectionTitle,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>عنوان القسم (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.logoDesign.sectionTitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.logoDesign
                              ? {
                                  ...p,
                                  logoDesign: {
                                    ...p.logoDesign,
                                    sectionTitle: {
                                      ...p.logoDesign.sectionTitle,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#F2EFE9]/10 pt-4 sm:grid-cols-2">
                    {draft.logoDesign.logos.map((logo, lIdx) => (
                      <div
                        key={logo.id}
                        className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3"
                      >
                        <img
                          src={logo.src}
                          alt={logo.alt.en}
                          className="aspect-[3/4] max-h-48 w-full bg-[#0C0C0B] object-contain"
                        />
                        <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                          {logo.code} — {logo.id}
                        </p>
                        <input
                          className={inputClass}
                          placeholder="Title (EN)"
                          value={logo.title.en}
                          onChange={(e) => {
                            if (!draft.logoDesign) return;
                            const next = [...draft.logoDesign.logos];
                            next[lIdx] = {
                              ...logo,
                              title: { ...logo.title, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.logoDesign
                                ? { ...p, logoDesign: { ...p.logoDesign, logos: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          className={inputClass}
                          placeholder="Description (EN)"
                          value={logo.description.en}
                          onChange={(e) => {
                            if (!draft.logoDesign) return;
                            const next = [...draft.logoDesign.logos];
                            next[lIdx] = {
                              ...logo,
                              description: { ...logo.description, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.logoDesign
                                ? { ...p, logoDesign: { ...p.logoDesign, logos: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="الوصف (AR)"
                          value={logo.description.ar}
                          onChange={(e) => {
                            if (!draft.logoDesign) return;
                            const next = [...draft.logoDesign.logos];
                            next[lIdx] = {
                              ...logo,
                              description: { ...logo.description, ar: e.target.value },
                            };
                            setDraft((p) =>
                              p.logoDesign
                                ? { ...p, logoDesign: { ...p.logoDesign, logos: next } }
                                : p,
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'menuDesign' && draft.menuDesign && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Section Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.menuDesign.sectionTitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.menuDesign
                              ? {
                                  ...p,
                                  menuDesign: {
                                    ...p.menuDesign,
                                    sectionTitle: {
                                      ...p.menuDesign.sectionTitle,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>عنوان القسم (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.menuDesign.sectionTitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.menuDesign
                              ? {
                                  ...p,
                                  menuDesign: {
                                    ...p.menuDesign,
                                    sectionTitle: {
                                      ...p.menuDesign.sectionTitle,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#F2EFE9]/10 pt-4 sm:grid-cols-2">
                    {draft.menuDesign.menus.map((menu, mIdx) => (
                      <div
                        key={menu.id}
                        className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3"
                      >
                        <img
                          src={menu.src}
                          alt={menu.alt.en}
                          className="aspect-[2/3] max-h-48 w-full bg-[#0C0C0B] object-contain"
                        />
                        <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                          {menu.code} — {menu.id}
                        </p>
                        <input
                          className={inputClass}
                          placeholder="Title (EN)"
                          value={menu.title.en}
                          onChange={(e) => {
                            if (!draft.menuDesign) return;
                            const next = [...draft.menuDesign.menus];
                            next[mIdx] = {
                              ...menu,
                              title: { ...menu.title, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.menuDesign
                                ? { ...p, menuDesign: { ...p.menuDesign, menus: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          className={inputClass}
                          placeholder="Description (EN)"
                          value={menu.description.en}
                          onChange={(e) => {
                            if (!draft.menuDesign) return;
                            const next = [...draft.menuDesign.menus];
                            next[mIdx] = {
                              ...menu,
                              description: { ...menu.description, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.menuDesign
                                ? { ...p, menuDesign: { ...p.menuDesign, menus: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="الوصف (AR)"
                          value={menu.description.ar}
                          onChange={(e) => {
                            if (!draft.menuDesign) return;
                            const next = [...draft.menuDesign.menus];
                            next[mIdx] = {
                              ...menu,
                              description: { ...menu.description, ar: e.target.value },
                            };
                            setDraft((p) =>
                              p.menuDesign
                                ? { ...p, menuDesign: { ...p.menuDesign, menus: next } }
                                : p,
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'flyerDesign' && draft.flyerDesign && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Section Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.flyerDesign.sectionTitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.flyerDesign
                              ? {
                                  ...p,
                                  flyerDesign: {
                                    ...p.flyerDesign,
                                    sectionTitle: {
                                      ...p.flyerDesign.sectionTitle,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>عنوان القسم (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.flyerDesign.sectionTitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.flyerDesign
                              ? {
                                  ...p,
                                  flyerDesign: {
                                    ...p.flyerDesign,
                                    sectionTitle: {
                                      ...p.flyerDesign.sectionTitle,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#F2EFE9]/10 pt-4 sm:grid-cols-2">
                    {draft.flyerDesign.flyers.map((flyer, fIdx) => (
                      <div
                        key={flyer.id}
                        className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3"
                      >
                        <img
                          src={flyer.src}
                          alt={flyer.alt.en}
                          className="aspect-[3/4] max-h-48 w-full bg-[#0C0C0B] object-contain"
                        />
                        <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                          {flyer.code} — {flyer.categoryId}
                        </p>
                        <input
                          className={inputClass}
                          placeholder="Title (EN)"
                          value={flyer.title.en}
                          onChange={(e) => {
                            if (!draft.flyerDesign) return;
                            const next = [...draft.flyerDesign.flyers];
                            next[fIdx] = {
                              ...flyer,
                              title: { ...flyer.title, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.flyerDesign
                                ? { ...p, flyerDesign: { ...p.flyerDesign, flyers: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          className={inputClass}
                          placeholder="Description (EN)"
                          value={flyer.description.en}
                          onChange={(e) => {
                            if (!draft.flyerDesign) return;
                            const next = [...draft.flyerDesign.flyers];
                            next[fIdx] = {
                              ...flyer,
                              description: { ...flyer.description, en: e.target.value },
                            };
                            setDraft((p) =>
                              p.flyerDesign
                                ? { ...p, flyerDesign: { ...p.flyerDesign, flyers: next } }
                                : p,
                            );
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="الوصف (AR)"
                          value={flyer.description.ar}
                          onChange={(e) => {
                            if (!draft.flyerDesign) return;
                            const next = [...draft.flyerDesign.flyers];
                            next[fIdx] = {
                              ...flyer,
                              description: { ...flyer.description, ar: e.target.value },
                            };
                            setDraft((p) =>
                              p.flyerDesign
                                ? { ...p, flyerDesign: { ...p.flyerDesign, flyers: next } }
                                : p,
                            );
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'uxui' && draft.uxCaseStudy && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Title (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.uxCaseStudy.sectionTitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    sectionTitle: {
                                      ...p.uxCaseStudy.sectionTitle,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>العنوان (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.uxCaseStudy.sectionTitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    sectionTitle: {
                                      ...p.uxCaseStudy.sectionTitle,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Subtitle (EN)</label>
                      <input
                        className={inputClass}
                        value={draft.uxCaseStudy.subtitle.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    subtitle: { ...p.uxCaseStudy.subtitle, en: e.target.value },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>الوصف المختصر (AR)</label>
                      <input
                        dir="rtl"
                        className={inputClass}
                        value={draft.uxCaseStudy.subtitle.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    subtitle: { ...p.uxCaseStudy.subtitle, ar: e.target.value },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Description (EN)</label>
                      <textarea
                        rows={3}
                        className={inputClass}
                        value={draft.uxCaseStudy.description.en}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    description: {
                                      ...p.uxCaseStudy.description,
                                      en: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>الشرح (AR)</label>
                      <textarea
                        dir="rtl"
                        rows={3}
                        className={inputClass}
                        value={draft.uxCaseStudy.description.ar}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: {
                                    ...p.uxCaseStudy,
                                    description: {
                                      ...p.uxCaseStudy.description,
                                      ar: e.target.value,
                                    },
                                  },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>PDF URL</label>
                      <input
                        dir="ltr"
                        className={inputClass}
                        value={draft.uxCaseStudy.pdfUrl}
                        onChange={(e) =>
                          setDraft((p) =>
                            p.uxCaseStudy
                              ? {
                                  ...p,
                                  uxCaseStudy: { ...p.uxCaseStudy, pdfUrl: e.target.value },
                                }
                              : p,
                          )
                        }
                      />
                    </div>
                  </div>
                  <p className="font-mono text-[10px] text-[#B8A88A]" dir="ltr">
                    {draft.uxCaseStudy.slides.length} slides — {draft.uxCaseStudy.pdfUrl}
                  </p>
                  {draft.uxCaseStudy.projects && draft.uxCaseStudy.projects.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 border-t border-[#F2EFE9]/10 pt-4 sm:grid-cols-2">
                      {draft.uxCaseStudy.projects.map((proj, pIdx) => (
                        <div
                          key={proj.id}
                          className="space-y-2.5 border border-[#F2EFE9]/12 bg-[#070707] p-3"
                        >
                          <img
                            src={proj.src}
                            alt={proj.alt.en}
                            className="aspect-[3/4] max-h-48 w-full bg-[#0C0C0B] object-contain"
                          />
                          <p dir="ltr" className="truncate font-mono text-[10px] text-[#B8A88A]">
                            {proj.code} — {proj.categoryId}
                          </p>
                          <input
                            className={inputClass}
                            placeholder="Title (EN)"
                            value={proj.title.en}
                            onChange={(e) => {
                              if (!draft.uxCaseStudy?.projects) return;
                              const next = [...draft.uxCaseStudy.projects];
                              next[pIdx] = {
                                ...proj,
                                title: { ...proj.title, en: e.target.value },
                              };
                              setDraft((p) =>
                                p.uxCaseStudy
                                  ? { ...p, uxCaseStudy: { ...p.uxCaseStudy, projects: next } }
                                  : p,
                              );
                            }}
                          />
                          <input
                            className={inputClass}
                            placeholder="Description (EN)"
                            value={proj.description.en}
                            onChange={(e) => {
                              if (!draft.uxCaseStudy?.projects) return;
                              const next = [...draft.uxCaseStudy.projects];
                              next[pIdx] = {
                                ...proj,
                                description: { ...proj.description, en: e.target.value },
                              };
                              setDraft((p) =>
                                p.uxCaseStudy
                                  ? { ...p, uxCaseStudy: { ...p.uxCaseStudy, projects: next } }
                                  : p,
                              );
                            }}
                          />
                          <input
                            dir="rtl"
                            className={inputClass}
                            placeholder="الوصف (AR)"
                            value={proj.description.ar}
                            onChange={(e) => {
                              if (!draft.uxCaseStudy?.projects) return;
                              const next = [...draft.uxCaseStudy.projects];
                              next[pIdx] = {
                                ...proj,
                                description: { ...proj.description, ar: e.target.value },
                              };
                              setDraft((p) =>
                                p.uxCaseStudy
                                  ? { ...p, uxCaseStudy: { ...p.uxCaseStudy, projects: next } }
                                  : p,
                              );
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'about' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Role Label (EN)</label>
                    <input
                      className={inputClass}
                      value={draft.about.roleLabel.en}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          about: { ...p.about, roleLabel: { ...p.about.roleLabel, en: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>المسمى (AR)</label>
                    <input
                      dir="rtl"
                      className={inputClass}
                      value={draft.about.roleLabel.ar}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          about: { ...p.about, roleLabel: { ...p.about.roleLabel, ar: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Bio (EN)</label>
                    <textarea
                      rows={5}
                      className={inputClass}
                      value={draft.about.bio.en}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          about: { ...p.about, bio: { ...p.about.bio, en: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>النبذة (AR)</label>
                    <textarea
                      dir="rtl"
                      rows={5}
                      className={inputClass}
                      value={draft.about.bio.ar}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          about: { ...p.about, bio: { ...p.about.bio, ar: e.target.value } },
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-5">
                  {draft.projects.map((proj, idx) => (
                    <div key={proj.id} className="space-y-3 border border-[#F2EFE9]/12 bg-[#080808] p-4">
                      <p dir="ltr" className="font-mono text-xs text-[#B8A88A]">
                        {proj.code} — {proj.id}
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          placeholder="Title (EN)"
                          value={proj.title.en}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = { ...proj, title: { ...proj.title, en: e.target.value } };
                            setDraft((p) => ({ ...p, projects: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="العنوان (AR)"
                          value={proj.title.ar}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = { ...proj, title: { ...proj.title, ar: e.target.value } };
                            setDraft((p) => ({ ...p, projects: next }));
                          }}
                        />
                        <input
                          className={inputClass}
                          placeholder="Category (EN)"
                          value={proj.category.en}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = {
                              ...proj,
                              category: { ...proj.category, en: e.target.value },
                            };
                            setDraft((p) => ({ ...p, projects: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          placeholder="الفئة (AR)"
                          value={proj.category.ar}
                          onChange={(e) => {
                            const next = [...draft.projects];
                            next[idx] = {
                              ...proj,
                              category: { ...proj.category, ar: e.target.value },
                            };
                            setDraft((p) => ({ ...p, projects: next }));
                          }}
                        />
                      </div>
                      {proj.videos && proj.videos.length > 0 && (
                        <div className="space-y-3 border-t border-[#F2EFE9]/10 pt-3">
                          {proj.videos.map((vid, vIdx) => (
                            <div key={vid.id} className="space-y-2">
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                <input
                                  className={inputClass}
                                  placeholder="Video Title (EN)"
                                  value={vid.title.en}
                                  onChange={(e) => {
                                    const next = [...draft.projects];
                                    const nextVideos = [...(proj.videos ?? [])];
                                    nextVideos[vIdx] = {
                                      ...vid,
                                      title: { ...vid.title, en: e.target.value },
                                    };
                                    next[idx] = { ...proj, videos: nextVideos };
                                    setDraft((p) => ({ ...p, projects: next }));
                                  }}
                                />
                                <input
                                  dir="rtl"
                                  className={inputClass}
                                  placeholder="عنوان الفيديو (AR)"
                                  value={vid.title.ar}
                                  onChange={(e) => {
                                    const next = [...draft.projects];
                                    const nextVideos = [...(proj.videos ?? [])];
                                    nextVideos[vIdx] = {
                                      ...vid,
                                      title: { ...vid.title, ar: e.target.value },
                                    };
                                    next[idx] = { ...proj, videos: nextVideos };
                                    setDraft((p) => ({ ...p, projects: next }));
                                  }}
                                />
                                <input
                                  dir="ltr"
                                  className={inputClass}
                                  placeholder="00:21"
                                  value={vid.duration ?? ''}
                                  onChange={(e) => {
                                    const next = [...draft.projects];
                                    const nextVideos = [...(proj.videos ?? [])];
                                    nextVideos[vIdx] = { ...vid, duration: e.target.value };
                                    next[idx] = { ...proj, videos: nextVideos };
                                    setDraft((p) => ({ ...p, projects: next }));
                                  }}
                                />
                              </div>
                              <input
                                dir="ltr"
                                className={inputClass}
                                placeholder="Video URL (YouTube or /assets/...)"
                                value={vid.src}
                                onChange={(e) => {
                                  const next = [...draft.projects];
                                  const nextVideos = [...(proj.videos ?? [])];
                                  nextVideos[vIdx] = { ...vid, src: e.target.value };
                                  next[idx] = { ...proj, videos: nextVideos };
                                  setDraft((p) => ({ ...p, projects: next }));
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reach' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Instagram Handle</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.reach.instagramHandle}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, reach: { ...p.reach, instagramHandle: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Instagram URL</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.reach.instagramUrl}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, reach: { ...p.reach, instagramUrl: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Instagram Reel (K)</label>
                    <input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft.reach.instagramReelTarget}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          reach: { ...p.reach, instagramReelTarget: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>YouTube URL</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      placeholder="https://www.youtube.com/..."
                      value={draft.reach.youtubeUrl}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, reach: { ...p.reach, youtubeUrl: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>YouTube Single Video (M+)</label>
                    <input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft.reach.youtubeViewsTarget}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          reach: { ...p.reach, youtubeViewsTarget: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>YouTube Subscribers (K)</label>
                    <input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft.reach.youtubeSubsTarget}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          reach: { ...p.reach, youtubeSubsTarget: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-4">
                  {draft.experience.map((item, idx) => (
                    <div key={item.code} className="space-y-3 border border-[#F2EFE9]/12 bg-[#080808] p-4">
                      <p dir="ltr" className="font-mono text-xs text-[#B8A88A]">{item.code}</p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          value={item.organization.en}
                          placeholder="Organization (EN)"
                          onChange={(e) => {
                            const next = [...draft.experience];
                            next[idx] = {
                              ...item,
                              organization: { ...item.organization, en: e.target.value },
                            };
                            setDraft((p) => ({ ...p, experience: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          value={item.organization.ar}
                          placeholder="الجهة (AR)"
                          onChange={(e) => {
                            const next = [...draft.experience];
                            next[idx] = {
                              ...item,
                              organization: { ...item.organization, ar: e.target.value },
                            };
                            setDraft((p) => ({ ...p, experience: next }));
                          }}
                        />
                        <input
                          className={inputClass}
                          value={item.period.en}
                          placeholder="Period (EN)"
                          onChange={(e) => {
                            const next = [...draft.experience];
                            next[idx] = { ...item, period: { ...item.period, en: e.target.value } };
                            setDraft((p) => ({ ...p, experience: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          value={item.period.ar}
                          placeholder="الفترة (AR)"
                          onChange={(e) => {
                            const next = [...draft.experience];
                            next[idx] = { ...item, period: { ...item.period, ar: e.target.value } };
                            setDraft((p) => ({ ...p, experience: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      dir="ltr"
                      className={inputClass}
                      placeholder={isRtl ? 'أضف برنامجاً أو مهارة' : 'Add tool or software'}
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[#B8A88A]/65 bg-[#B8A88A]/12 px-4 text-xs uppercase tracking-[0.2em] text-[#F2EFE9] hover:bg-[#B8A88A]/25 cursor-pointer"
                    >
                      <Plus size={14} />
                      {isRtl ? 'إضافة' : 'Add'}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {draft.skills.map((skill, idx) => (
                      <div
                        key={`${skill}-${idx}`}
                        className="flex items-center justify-between gap-2 border border-[#F2EFE9]/12 bg-[#080808] px-3.5 py-2.5"
                      >
                        <span dir="ltr" className="text-sm text-[#ECE6D8]">{skill}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${skill}`}
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              skills: p.skills.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[#F2EFE9]/45 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  {draft.education.map((item, idx) => (
                    <div key={item.code} className="space-y-3 border border-[#F2EFE9]/12 bg-[#080808] p-4">
                      <p dir="ltr" className="font-mono text-xs text-[#B8A88A]">{item.code}</p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          value={item.title.en}
                          placeholder="Title (EN)"
                          onChange={(e) => {
                            const next = [...draft.education];
                            next[idx] = { ...item, title: { ...item.title, en: e.target.value } };
                            setDraft((p) => ({ ...p, education: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          value={item.title.ar}
                          placeholder="المؤهل (AR)"
                          onChange={(e) => {
                            const next = [...draft.education];
                            next[idx] = { ...item, title: { ...item.title, ar: e.target.value } };
                            setDraft((p) => ({ ...p, education: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'languages' && (
                <div className="space-y-4">
                  {draft.languages.map((item, idx) => (
                    <div key={item.code} className="space-y-3 border border-[#F2EFE9]/12 bg-[#080808] p-4">
                      <p dir="ltr" className="font-mono text-xs text-[#B8A88A]">{item.code}</p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className={inputClass}
                          value={item.language.en}
                          placeholder="Language (EN)"
                          onChange={(e) => {
                            const next = [...draft.languages];
                            next[idx] = { ...item, language: { ...item.language, en: e.target.value } };
                            setDraft((p) => ({ ...p, languages: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          value={item.language.ar}
                          placeholder="اللغة (AR)"
                          onChange={(e) => {
                            const next = [...draft.languages];
                            next[idx] = { ...item, language: { ...item.language, ar: e.target.value } };
                            setDraft((p) => ({ ...p, languages: next }));
                          }}
                        />
                        <input
                          className={inputClass}
                          value={item.proficiency.en}
                          placeholder="Proficiency (EN)"
                          onChange={(e) => {
                            const next = [...draft.languages];
                            next[idx] = {
                              ...item,
                              proficiency: { ...item.proficiency, en: e.target.value },
                            };
                            setDraft((p) => ({ ...p, languages: next }));
                          }}
                        />
                        <input
                          dir="rtl"
                          className={inputClass}
                          value={item.proficiency.ar}
                          placeholder="المستوى (AR)"
                          onChange={(e) => {
                            const next = [...draft.languages];
                            next[idx] = {
                              ...item,
                              proficiency: { ...item.proficiency, ar: e.target.value },
                            };
                            setDraft((p) => ({ ...p, languages: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>WhatsApp Phone</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.contact.displayPhone}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, contact: { ...p.contact, displayPhone: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>WhatsApp URL</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.contact.whatsappUrl}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, contact: { ...p.contact, whatsappUrl: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.contact.emailAddress}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, contact: { ...p.contact, emailAddress: e.target.value } }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Instagram Handle</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.contact.instagramHandle}
                      onChange={(e) =>
                        setDraft((p) => ({
                          ...p,
                          contact: { ...p.contact, instagramHandle: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Instagram URL</label>
                    <input
                      dir="ltr"
                      className={inputClass}
                      value={draft.contact.instagramUrl}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, contact: { ...p.contact, instagramUrl: e.target.value } }))
                      }
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Save Bar */}
            <div className="mt-6 flex flex-col gap-3 border-t border-[#F2EFE9]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-h-[1.25rem]">
                {saveStatus && (
                  <p
                    className={`inline-flex items-center gap-1.5 text-xs ${
                      saveStatus.kind === 'ok' ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {saveStatus.kind === 'ok' && <Check size={14} />}
                    {saveStatus.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                disabled={saveBusy}
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 border border-[#B8A88A]/80 bg-[#B8A88A]/18 px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#F2EFE9] transition-colors hover:bg-[#B8A88A]/32 disabled:opacity-50 cursor-pointer"
              >
                <Save size={14} />
                {saveBusy
                  ? isRtl
                    ? 'جاري الحفظ...'
                    : 'Saving...'
                  : isRtl
                    ? 'حفظ في الباك اند'
                    : 'Save to Backend'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
