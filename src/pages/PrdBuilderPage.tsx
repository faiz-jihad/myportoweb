import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Code2,
  Copy,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Layers,
  Link2,
  Loader2,
  Mail,
  MessageCircle,
  Moon,
  Rocket,
  Send,
  ShieldCheck,
  Sun,
  Wallet,
  Zap,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { OWNER } from '../data/projects';
import { PRD_COPY } from '../data/prdTranslations';
import { SuccessLottie, playSuccessChime } from '../components/SuccessLottie';
import {
  INITIAL_PRD_DATA,
  buildMailtoFallbackUrl,
  formatIndonesianTimestamp,
  generatePrdMarkdown,
  getOptionLabel,
  getSelectedLabels,
  type PrdFormData,
} from '../lib/prdGenerator';

type SendState =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'success'; submittedAt: string }
  | { status: 'error'; message: string; isNotConfigured?: boolean };

const TIMELINE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  urgent: Zap,
  normal: CalendarClock,
  flexible: Clock,
  unsure: HelpCircle,
};

const BUDGET_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'under-5m': Wallet,
  '5m-15m': Layers,
  '15m-30m': Rocket,
  'above-30m': Building2,
  discuss: MessageCircle,
};

const DRAFT_KEY = 'fa-prd-draft-v1';

const ValidCheck: React.FC<{ show: boolean }> = ({ show }) =>
  show ? (
    <Check
      className="w-4 h-4 text-[#00AA6C] pointer-events-none shrink-0"
      aria-hidden="true"
    />
  ) : null;

export const PrdBuilderPage: React.FC = () => {
  const { navigate, shift, toggleShift, lang, prefersReducedMotion } = usePortfolio();
  const isDay = shift === 'day';
  const copy = PRD_COPY[lang];

  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [form, setForm] = useState<PrdFormData>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) return { ...INITIAL_PRD_DATA, ...JSON.parse(saved) };
    } catch {
      // Ignore storage errors
    }
    return INITIAL_PRD_DATA;
  });
  const [draftSavedAt, setDraftSavedAt] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<'formatted' | 'markdown'>('formatted');
  const [copied, setCopied] = useState(false);
  const [sendState, setSendState] = useState<SendState>({ status: 'idle' });
  const prevStepRef = useRef<number>(1);

  // Auto-save draft so clients never lose progress on refresh
  useEffect(() => {
    if (sendState.status === 'success') return;
    const hasContent =
      form.clientName ||
      form.clientEmail ||
      form.projectName ||
      form.problemDescription ||
      form.services.length > 0 ||
      form.features.length > 0;
    if (!hasContent) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
      setDraftSavedAt(true);
      const t = window.setTimeout(() => setDraftSavedAt(false), 1400);
      return () => window.clearTimeout(t);
    } catch {
      // Ignore storage errors
    }
  }, [form, sendState.status]);

  // Play success chime when entering Step 5 (brief ready to review & send)
  useEffect(() => {
    if (step === 5 && prevStepRef.current !== 5) {
      playSuccessChime();
    }
    prevStepRef.current = step;
  }, [step]);

  const submittedAt = useMemo(() => formatIndonesianTimestamp(), []);
  const markdown = useMemo(() => generatePrdMarkdown(form, submittedAt), [form, submittedAt]);

  const serviceLabels = getSelectedLabels(form.services, copy.services);
  const featureLabels = getSelectedLabels(form.features, copy.features);
  const timelineLabel = form.timeline
    ? getOptionLabel(form.timeline, copy.timelines)
    : copy.sideNotChosen;
  const budgetLabel = form.budget
    ? getOptionLabel(form.budget, copy.budgets)
    : copy.sideNotChosen;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail.trim());

  // Dynamic real completion percentage based on filled fields
  const completionPct = useMemo(() => {
    const checks = [
      form.clientName.trim().length >= 2,
      isEmailValid,
      form.clientWhatsapp.trim().length >= 8,
      form.projectName.trim().length >= 3,
      form.problemDescription.trim().length >= 15,
      form.services.length > 0,
      Boolean(form.timeline),
      Boolean(form.budget),
    ];
    const doneCount = checks.filter(Boolean).length;
    return Math.round((doneCount / checks.length) * 100);
  }, [form, isEmailValid]);

  const updateField = <K extends keyof PrdFormData>(key: K, value: PrdFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const toggleArrayItem = (key: 'services' | 'features', id: string) => {
    setForm((prev) => {
      const exists = prev[key].includes(id);
      return {
        ...prev,
        [key]: exists ? prev[key].filter((item) => item !== id) : [...prev[key], id],
      };
    });
    if (errorMsg) setErrorMsg(null);
  };

  const validateStep = (targetStep: number): string | null => {
    if (targetStep === 1) {
      if (!form.clientName.trim()) return copy.errName;
      if (!form.clientEmail.trim()) return copy.errEmailEmpty;
      if (!isEmailValid) return copy.errEmailInvalid;
      if (!form.clientWhatsapp.trim()) return copy.errWa;
      if (!form.projectName.trim()) return copy.errProj;
      if (form.problemDescription.trim().length < 15) return copy.errProb;
    }
    if (targetStep === 2 && form.services.length === 0) return copy.errService;
    if (targetStep === 4) {
      if (!form.timeline) return copy.errTime;
      if (!form.budget) return copy.errBudget;
    }
    return null;
  };

  const goNext = () => {
    const err = validateStep(step);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    setDirection(1);
    setStep((prev) => Math.min(copy.steps.length, prev + 1));
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const goBack = () => {
    setErrorMsg(null);
    setDirection(-1);
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const jumpToStep = (target: number) => {
    if (target === step) return;
    if (target < step) {
      setErrorMsg(null);
      setDirection(-1);
      setStep(target);
      return;
    }
    for (let s = step; s < target; s++) {
      const err = validateStep(s);
      if (err) {
        setErrorMsg(err);
        setStep(s);
        return;
      }
    }
    setErrorMsg(null);
    setDirection(1);
    setStep(target);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = (ext: 'md' | 'txt') => {
    const slug = (form.projectName.trim() || 'project-brief')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const blob = new Blob([markdown], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PRD-${slug}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSendPrd = async () => {
    const nowLabel = formatIndonesianTimestamp();
    setSendState({ status: 'sending' });

    // 1. Try custom HTML email endpoint (/api/send-prd via Gmail SMTP on Vercel)
    try {
      const apiRes = await fetch('/api/send-prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submittedAt: nowLabel,
        }),
      });
      if (apiRes.ok) {
        const apiData = await apiRes.json().catch(() => ({}));
        if (apiData?.ok) {
          setSendState({ status: 'success', submittedAt: nowLabel });
          playSuccessChime();
          return;
        }
      }
    } catch {
      // Fall through cleanly to Web3Forms / mailto fallback when running on static localhost
    }

    // 2. Fallback: Web3Forms (works directly from localhost & static hosts)
    const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    if (!web3Key) {
      const mailUrl = buildMailtoFallbackUrl(form, OWNER.email);
      window.open(mailUrl, '_self');
      setSendState({ status: 'success', submittedAt: nowLabel });
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      playSuccessChime();
      return;
    }

    const cleanSummaryLines = [
      `PROJECT BRIEF — ${form.projectName.trim()}`,
      `Dikirim: ${nowLabel} WIB`,
      ``,
      `KONTAK KLIEN`,
      `Nama / Usaha : ${form.clientName.trim()}`,
      `Email        : ${form.clientEmail.trim()}`,
      `WhatsApp     : ${form.clientWhatsapp.trim()}`,
      ``,
      `KEBUTUHAN PROYEK`,
      `Layanan      : ${serviceLabels.join(', ') || '-'}`,
      `Fitur Utama  : ${featureLabels.length > 0 ? featureLabels.join(', ') : '-'}`,
      ...(form.customFeatures.trim() ? [`Tambahan     : ${form.customFeatures.trim()}`] : []),
      `Target Waktu : ${timelineLabel}`,
      `Budget       : ${budgetLabel}`,
      ...(form.referenceUrl.trim() ? [`Referensi    : ${form.referenceUrl.trim()}`] : []),
      ``,
      `MASALAH / TUJUAN`,
      form.problemDescription.trim(),
    ].join('\n');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Proyek Baru] ${form.projectName.trim()} — ${form.clientName.trim()}`,
          from_name: `${form.clientName.trim()} (via Portfolio)`,
          replyto: form.clientEmail.trim(),
          Proyek: form.projectName.trim(),
          Klien: form.clientName.trim(),
          Email: form.clientEmail.trim(),
          WhatsApp: form.clientWhatsapp.trim(),
          Layanan: serviceLabels.join(', ') || '-',
          Fitur: featureLabels.length > 0 ? featureLabels.join(', ') : '-',
          ...(form.customFeatures.trim() ? { Tambahan: form.customFeatures.trim() } : {}),
          Target_Waktu: timelineLabel,
          Budget: budgetLabel,
          ...(form.referenceUrl.trim() ? { Referensi: form.referenceUrl.trim() } : {}),
          Ringkasan: cleanSummaryLines,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload?.success) {
        setSendState({
          status: 'error',
          isNotConfigured: true,
          message: payload?.message || copy.errSend,
        });
        return;
      }
      setSendState({ status: 'success', submittedAt: nowLabel });
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      playSuccessChime();
    } catch {
      setSendState({
        status: 'error',
        isNotConfigured: true,
        message: copy.errNetwork,
      });
    }
  };

  const handleReset = () => {
    setForm(INITIAL_PRD_DATA);
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    setSendState({ status: 'idle' });
    setErrorMsg(null);
    setDirection(-1);
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const canvasCls = isDay ? 'bg-[#FFFFFF]/65 text-[#111111]' : 'bg-transparent text-[#F4F4F5]';
  const cardCls = isDay
    ? 'bg-[#FFFFFF]/90 backdrop-blur-md border-[#E5E5E5] text-[#111111]'
    : 'bg-[#121214]/88 backdrop-blur-md border-[#26262A] text-[#F4F4F5]';
  const cardFootCls = isDay
    ? 'bg-[#F5F5F5] border-t border-[#E5E5E5]'
    : 'bg-[#18181B] border-t border-[#26262A]';
  const borderCls = isDay ? 'border-[#E5E5E5]' : 'border-[#26262A]';
  const mutedCls = isDay ? 'text-[#5C5C63]' : 'text-[#A1A1AA]';
  const inputWrapCls = isDay
    ? 'bg-[#FFFFFF]/85 border-[#D4D4D4] focus-within:border-[#111111]'
    : 'bg-[#141416]/85 backdrop-blur-sm border-[#303036] focus-within:border-[#FAFAFA]';
  const inputElCls = isDay
    ? 'text-[#111111] placeholder:text-[#9CA3AF]'
    : 'text-[#FAFAFA] placeholder:text-[#66666E]';
  const pillBtnCls = isDay
    ? 'bg-[#000000] text-[#FFFFFF] hover:bg-[#222222]'
    : 'bg-[#FFFFFF] text-[#09090B] hover:bg-[#E4E4E7]';
  const chipIdleCls = isDay
    ? 'bg-[#FFFFFF] border-[#D8D8D8] text-[#111111] hover:border-[#111111]'
    : 'bg-[#141416] border-[#2C2C32] text-[#F4F4F5] hover:border-[#888890]';
  const chipActiveCls = isDay
    ? 'bg-[#111111] border-[#111111] text-[#FFFFFF]'
    : 'bg-[#FAFAFA] border-[#FAFAFA] text-[#09090B]';

  const slideVariants = {
    enter: (dir: number) => (prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? 18 : -18 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => (prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -18 : 18 }),
  };

  return (
    <section id="prd-builder" className={`min-h-screen pt-[68px] pb-24 transition-colors ${canvasCls}`}>
      {/* Centered Horizontal Connected Stepper Bar */}
      <div className={`border-b ${borderCls}`}>
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center justify-between max-w-[780px] mx-auto min-w-0">
            {copy.steps.map((s, idx) => {
              const isActive = s.id === step;
              const isDone = s.id < step;
              const lineFilled = s.id < step;
              const isLast = idx === copy.steps.length - 1;
              return (
                <React.Fragment key={s.id}>
                  <button
                    type="button"
                    onClick={() => jumpToStep(s.id)}
                    className="inline-flex items-center gap-2 sm:gap-2.5 bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AA6C] rounded-full"
                  >
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full grid place-items-center text-[12px] font-bold transition-all duration-300 ${
                        isDone
                          ? 'bg-[#00AA6C] text-white'
                          : isActive
                            ? isDay
                              ? 'bg-[#111111] text-[#FFFFFF] ring-4 ring-[#00AA6C]/20'
                              : 'bg-[#FAFAFA] text-[#09090B] ring-4 ring-[#00AA6C]/25'
                            : isDay
                              ? 'bg-transparent border border-[#D4D4D4] text-[#8A8A91] group-hover:border-[#111]'
                              : 'bg-transparent border border-[#323238] text-[#71717A] group-hover:border-white/50'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : s.id}
                    </span>
                    <span
                      className={`hidden sm:inline text-[13px] transition-colors ${
                        isActive
                          ? 'font-bold'
                          : isDone
                            ? 'font-semibold text-[#00AA6C]'
                            : `font-medium ${mutedCls} group-hover:opacity-100`
                      }`}
                    >
                      {s.short}
                    </span>
                  </button>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className={`flex-1 h-[2px] mx-1.5 sm:mx-3 rounded-full overflow-hidden min-w-[12px] ${
                        isDay ? 'bg-[#E5E5E5]' : 'bg-[#26262A]'
                      }`}
                    >
                      <motion.div
                        className="h-full w-full bg-[#00AA6C] origin-left"
                        initial={false}
                        animate={{ scaleX: lineFilled ? 1 : 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleShift}
            aria-label={isDay ? 'Dark mode' : 'Light mode'}
            className={`w-9 h-9 rounded-full border grid place-items-center cursor-pointer shrink-0 transition-colors ${chipIdleCls}`}
          >
            {isDay ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile active step label under the symmetrical dot-and-line bar */}
        <div className={`sm:hidden px-4 pb-3 -mt-1 text-center text-[12px] font-medium ${mutedCls}`}>
          <span className="font-mono text-[#00AA6C] font-semibold">
            {step}/{copy.steps.length}
          </span>
          <span className="mx-1.5 opacity-50">·</span>
          <span className={isDay ? 'text-[#111] font-semibold' : 'text-white font-semibold'}>
            {copy.steps[step - 1].short}
          </span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {/* Subtle Breadcrumb Back Link + Auto-save indicator */}
        <div className="mb-6 flex items-center justify-between gap-3">
          {step === 1 ? (
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`inline-flex items-center gap-1 text-[12.5px] bg-transparent border-0 p-0 cursor-pointer underline underline-offset-2 hover:opacity-75 transition-opacity ${mutedCls}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{copy.backHome}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={goBack}
              className={`inline-flex items-center gap-1 text-[12.5px] bg-transparent border-0 p-0 cursor-pointer underline underline-offset-2 hover:opacity-75 transition-opacity ${mutedCls}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{copy.steps[step - 2].short}</span>
            </button>
          )}
          <span
            aria-live="polite"
            className={`text-[11px] font-mono transition-opacity duration-300 ${
              draftSavedAt ? 'opacity-90 text-[#00AA6C]' : 'opacity-0'
            }`}
          >
            {lang === 'id' ? 'Draf tersimpan otomatis' : 'Draft saved'}
          </span>
        </div>

        {/* 2-Column Checkout Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7">
            {sendState.status === 'success' ? (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border p-8 text-center ${cardCls}`}
              >
                <div className="flex justify-center -mt-2 mb-2">
                  <SuccessLottie size={140} />
                </div>
                <h1 className="text-[26px] font-bold tracking-[-0.02em] m-0">
                  {copy.successTitle}
                </h1>
                <p className={`mt-2.5 text-[14.5px] leading-relaxed max-w-[44ch] mx-auto ${mutedCls}`}>
                  {copy.successDesc(form.clientName, form.projectName, sendState.submittedAt)}
                </p>

                <div
                  className={`mt-6 max-w-md mx-auto rounded-xl border p-4 text-left text-[13.5px] space-y-1.5 ${cardCls}`}
                >
                  <div className="font-bold mb-1">{copy.nextStepsTitle}</div>
                  <p className={`m-0 ${mutedCls}`}>1. {copy.nextStep1}</p>
                  <p className={`m-0 ${mutedCls}`}>2. {copy.nextStep2}</p>
                  <p className={`m-0 ${mutedCls}`}>3. {copy.nextStep3}</p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleDownload('md')}
                    className={`inline-flex items-center gap-2 h-11 px-5 rounded-full border text-[13.5px] font-semibold cursor-pointer ${chipIdleCls}`}
                  >
                    <Download className="w-4 h-4" />
                    <span>{copy.saveCopyBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`inline-flex items-center gap-2 h-11 px-7 rounded-full border-0 text-[13.5px] font-semibold cursor-pointer transition-colors ${pillBtnCls}`}
                  >
                    <span>{copy.newPrdBtn}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h1 className="text-[clamp(1.65rem,3vw,2.1rem)] font-bold tracking-[-0.025em] leading-tight m-0 mb-7">
                      {copy.steps[step - 1].title}
                    </h1>

                    {/* STEP 1 */}
                    {step === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-[14.5px] font-bold mb-3.5 m-0">{copy.contactHeading}</h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="block">
                              <span className="block text-[12.5px] font-semibold mb-1.5">
                                {copy.nameLabel} <span className="text-[#E11D48]">*</span>
                              </span>
                              <div className={`h-12 px-3.5 rounded-lg border flex items-center gap-2 transition-colors ${inputWrapCls}`}>
                                <input
                                  type="text"
                                  value={form.clientName}
                                  onChange={(e) => updateField('clientName', e.target.value)}
                                  placeholder={copy.namePlaceholder}
                                  className={`w-full bg-transparent border-0 outline-none text-[14px] ${inputElCls}`}
                                />
                                <ValidCheck show={form.clientName.trim().length >= 2} />
                              </div>
                            </label>

                            <label className="block">
                              <span className="block text-[12.5px] font-semibold mb-1.5">
                                {copy.emailLabel} <span className="text-[#E11D48]">*</span>
                              </span>
                              <div className={`h-12 px-3.5 rounded-lg border flex items-center gap-2 transition-colors ${inputWrapCls}`}>
                                <input
                                  type="email"
                                  value={form.clientEmail}
                                  onChange={(e) => updateField('clientEmail', e.target.value)}
                                  placeholder={copy.emailPlaceholder}
                                  className={`w-full bg-transparent border-0 outline-none text-[14px] ${inputElCls}`}
                                />
                                <ValidCheck show={isEmailValid} />
                              </div>
                            </label>
                          </div>
                        </div>

                        <div>
                          <h2 className="text-[14.5px] font-bold mb-3.5 m-0">{copy.projectHeading}</h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <label className="block">
                              <span className="block text-[12.5px] font-semibold mb-1.5">
                                {copy.waLabel} <span className="text-[#E11D48]">*</span>
                              </span>
                              <div className={`h-12 px-3.5 rounded-lg border flex items-center gap-2 transition-colors ${inputWrapCls}`}>
                                <input
                                  type="tel"
                                  value={form.clientWhatsapp}
                                  onChange={(e) => updateField('clientWhatsapp', e.target.value)}
                                  placeholder={copy.waPlaceholder}
                                  className={`w-full bg-transparent border-0 outline-none text-[14px] ${inputElCls}`}
                                />
                                <ValidCheck show={form.clientWhatsapp.trim().length >= 8} />
                              </div>
                            </label>

                            <label className="block">
                              <span className="block text-[12.5px] font-semibold mb-1.5">
                                {copy.projLabel} <span className="text-[#E11D48]">*</span>
                              </span>
                              <div className={`h-12 px-3.5 rounded-lg border flex items-center gap-2 transition-colors ${inputWrapCls}`}>
                                <input
                                  type="text"
                                  value={form.projectName}
                                  onChange={(e) => updateField('projectName', e.target.value)}
                                  placeholder={copy.projPlaceholder}
                                  className={`w-full bg-transparent border-0 outline-none text-[14px] ${inputElCls}`}
                                />
                                <ValidCheck show={form.projectName.trim().length >= 3} />
                              </div>
                            </label>
                          </div>

                          <label className="block">
                            <span className="block text-[12.5px] font-semibold mb-1.5">
                              {copy.probLabel} <span className="text-[#E11D48]">*</span>
                            </span>
                            <div className={`p-3.5 rounded-lg border transition-colors ${inputWrapCls}`}>
                              <textarea
                                rows={3}
                                value={form.problemDescription}
                                onChange={(e) => updateField('problemDescription', e.target.value)}
                                placeholder={copy.probPlaceholder}
                                className={`w-full bg-transparent border-0 outline-none resize-y text-[14px] leading-relaxed ${inputElCls}`}
                              />
                            </div>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                      <div className="space-y-4">
                        <p className={`text-[14px] -mt-4 mb-5 m-0 ${mutedCls}`}>{copy.servicesHint}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {copy.services.map((opt) => {
                            const selected = form.services.includes(opt.id);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => toggleArrayItem('services', opt.id)}
                                aria-pressed={selected}
                                className={`text-left p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                                  selected ? chipActiveCls : chipIdleCls
                                }`}
                              >
                                <span
                                  className={`mt-0.5 w-5 h-5 rounded-md border shrink-0 grid place-items-center transition-colors ${
                                    selected
                                      ? 'bg-[#00AA6C] border-[#00AA6C] text-white'
                                      : isDay
                                        ? 'border-[#C4C4C4]'
                                        : 'border-[#44444A]'
                                  }`}
                                >
                                  {selected && <Check className="w-3.5 h-3.5" />}
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[14px] font-semibold leading-snug">
                                    {opt.label}
                                  </span>
                                  <span className={`block text-[12px] mt-1 leading-relaxed ${selected ? 'opacity-80' : mutedCls}`}>
                                    {opt.description}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                      <div className="space-y-5">
                        <p className={`text-[14px] -mt-4 mb-5 m-0 ${mutedCls}`}>{copy.featuresHint}</p>
                        <div className="space-y-2.5">
                          {copy.features.map((opt) => {
                            const selected = form.features.includes(opt.id);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => toggleArrayItem('features', opt.id)}
                                aria-pressed={selected}
                                className={`w-full text-left p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                                  selected ? chipActiveCls : chipIdleCls
                                }`}
                              >
                                <span className="min-w-0">
                                  <span className="block text-[14px] font-semibold leading-snug">
                                    {opt.label}
                                  </span>
                                  <span className={`block text-[12px] mt-0.5 ${selected ? 'opacity-80' : mutedCls}`}>
                                    {opt.description}
                                  </span>
                                </span>
                                <span
                                  className={`w-10 h-6 rounded-full p-0.5 shrink-0 transition-colors flex items-center ${
                                    selected
                                      ? 'bg-[#00AA6C] justify-end'
                                      : isDay
                                        ? 'bg-black/15 justify-start'
                                        : 'bg-white/20 justify-start'
                                  }`}
                                >
                                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <label className="block pt-1">
                          <span className="block text-[12.5px] font-semibold mb-1.5">
                            {copy.customFeatLabel}
                          </span>
                          <div className={`p-3.5 rounded-lg border transition-colors ${inputWrapCls}`}>
                            <textarea
                              rows={2}
                              value={form.customFeatures}
                              onChange={(e) => updateField('customFeatures', e.target.value)}
                              placeholder={copy.customFeatPlaceholder}
                              className={`w-full bg-transparent border-0 outline-none resize-y text-[14px] leading-relaxed ${inputElCls}`}
                            />
                          </div>
                        </label>
                      </div>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                      <div className="space-y-7">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <Clock className="w-4 h-4 text-[#00AA6C]" />
                            <span className="text-[13.5px] font-bold">
                              {copy.timelineLabel} <span className="text-[#E11D48]">*</span>
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {copy.timelines.map((opt) => {
                              const selected = form.timeline === opt.id;
                              const Icon = TIMELINE_ICONS[opt.id] || Clock;
                              const isRecommended = opt.id === 'normal';
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => updateField('timeline', opt.id)}
                                  aria-pressed={selected}
                                  className={`group text-left p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                                    selected
                                      ? isDay
                                        ? 'bg-[#00AA6C]/[0.07] border-[#00AA6C] text-[#111]'
                                        : 'bg-[#00AA6C]/[0.12] border-[#00AA6C] text-[#FAFAFA]'
                                      : chipIdleCls
                                  }`}
                                >
                                  <span
                                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 transition-colors ${
                                      selected
                                        ? 'bg-[#00AA6C] text-white'
                                        : isDay
                                          ? 'bg-black/[0.05] text-[#111] group-hover:bg-black/[0.09]'
                                          : 'bg-white/[0.07] text-white/85 group-hover:bg-white/[0.12]'
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="flex items-center justify-between gap-2">
                                      <span className="text-[14.5px] font-bold leading-snug">
                                        {opt.label}
                                      </span>
                                      {selected ? (
                                        <span className="w-5 h-5 rounded-full bg-[#00AA6C] text-white grid place-items-center shrink-0">
                                          <Check className="w-3 h-3" />
                                        </span>
                                      ) : isRecommended ? (
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#00AA6C]/15 text-[#00AA6C] shrink-0">
                                          {lang === 'id' ? 'Ideal' : 'Popular'}
                                        </span>
                                      ) : null}
                                    </span>
                                    <span className={`block text-[12.5px] mt-1 leading-snug ${mutedCls}`}>
                                      {opt.description}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <Wallet className="w-4 h-4 text-[#00AA6C]" />
                            <span className="text-[13.5px] font-bold">
                              {copy.budgetLabel} <span className="text-[#E11D48]">*</span>
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {copy.budgets.map((opt) => {
                              const selected = form.budget === opt.id;
                              const Icon = BUDGET_ICONS[opt.id] || Wallet;
                              const isWide = opt.id === 'discuss';
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => updateField('budget', opt.id)}
                                  aria-pressed={selected}
                                  className={`group text-left p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                                    isWide ? 'sm:col-span-2' : ''
                                  } ${
                                    selected
                                      ? isDay
                                        ? 'bg-[#00AA6C]/[0.07] border-[#00AA6C] text-[#111]'
                                        : 'bg-[#00AA6C]/[0.12] border-[#00AA6C] text-[#FAFAFA]'
                                      : chipIdleCls
                                  }`}
                                >
                                  <span
                                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 transition-colors ${
                                      selected
                                        ? 'bg-[#00AA6C] text-white'
                                        : isDay
                                          ? 'bg-black/[0.05] text-[#111] group-hover:bg-black/[0.09]'
                                          : 'bg-white/[0.07] text-white/85 group-hover:bg-white/[0.12]'
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="flex items-center justify-between gap-2">
                                      <span className="text-[14.5px] font-bold leading-snug">
                                        {opt.label}
                                      </span>
                                      {selected && (
                                        <span className="w-5 h-5 rounded-full bg-[#00AA6C] text-white grid place-items-center shrink-0">
                                          <Check className="w-3 h-3" />
                                        </span>
                                      )}
                                    </span>
                                    <span className={`block text-[12.5px] mt-1 leading-snug ${mutedCls}`}>
                                      {opt.description}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <label className="block">
                          <span className="block text-[13px] font-semibold mb-2">
                            {copy.refLabel}
                          </span>
                          <div className={`h-12 px-3.5 rounded-xl border flex items-center gap-2.5 transition-colors ${inputWrapCls}`}>
                            <Link2 className={`w-4 h-4 shrink-0 ${mutedCls}`} />
                            <input
                              type="text"
                              value={form.referenceUrl}
                              onChange={(e) => updateField('referenceUrl', e.target.value)}
                              placeholder={copy.refPlaceholder}
                              className={`w-full bg-transparent border-0 outline-none text-[14px] ${inputElCls}`}
                            />
                            <ValidCheck show={form.referenceUrl.trim().length > 3} />
                          </div>
                        </label>
                      </div>
                    )}

                    {/* STEP 5 */}
                    {step === 5 && (
                      <div className="space-y-4">
                        <div className={`rounded-2xl border p-4 flex items-center gap-3 ${cardCls}`}>
                          <SuccessLottie size={72} />
                          <div className="min-w-0">
                            <div className="text-[15px] font-bold text-[#00AA6C] leading-snug">
                              {copy.readyTitle}
                            </div>
                            <p className={`text-[13px] mt-0.5 m-0 ${mutedCls}`}>{copy.readySub}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className={`text-[13.5px] m-0 ${mutedCls}`}>{copy.checkHint}</p>
                          <div className={`inline-flex rounded-lg border p-0.5 ${cardCls}`}>
                            <button
                              type="button"
                              onClick={() => setPreviewTab('formatted')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-semibold border-0 cursor-pointer ${
                                previewTab === 'formatted'
                                  ? isDay
                                    ? 'bg-[#111] text-white'
                                    : 'bg-white text-[#111]'
                                  : `bg-transparent ${mutedCls}`
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" /> {copy.tabClean}
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewTab('markdown')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-semibold border-0 cursor-pointer ${
                                previewTab === 'markdown'
                                  ? isDay
                                    ? 'bg-[#111] text-white'
                                    : 'bg-white text-[#111]'
                                  : `bg-transparent ${mutedCls}`
                              }`}
                            >
                              <Code2 className="w-3.5 h-3.5" /> {copy.tabMarkdown}
                            </button>
                          </div>
                        </div>

                        {previewTab === 'formatted' ? (
                          <div className={`rounded-xl border p-5 sm:p-6 space-y-5 text-[14px] ${cardCls}`}>
                            <div>
                              <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#00AA6C] m-0 mb-1">
                                {copy.execTitle}
                              </h3>
                              <p className="m-0 leading-relaxed">
                                {copy.execJoin(
                                  form.projectName,
                                  form.clientName,
                                  serviceLabels.join(', '),
                                  timelineLabel,
                                  budgetLabel,
                                )}
                              </p>
                            </div>
                            <div className={`pt-4 border-t ${borderCls}`}>
                              <h3 className={`text-[11px] font-bold uppercase tracking-[0.08em] m-0 mb-1.5 ${mutedCls}`}>
                                {copy.probTitle}
                              </h3>
                              <p className="m-0 leading-relaxed whitespace-pre-wrap">{form.problemDescription}</p>
                            </div>
                            <div className={`pt-4 border-t ${borderCls}`}>
                              <h3 className={`text-[11px] font-bold uppercase tracking-[0.08em] m-0 mb-2 ${mutedCls}`}>
                                {copy.scopeTitle}
                              </h3>
                              {featureLabels.length > 0 ? (
                                <ul className="m-0 pl-5 space-y-1">
                                  {featureLabels.map((lbl) => (
                                    <li key={lbl}>{lbl}</li>
                                  ))}
                                </ul>
                              ) : (
                                <p className={`m-0 italic ${mutedCls}`}>{copy.scopeEmpty}</p>
                              )}
                              {form.customFeatures.trim() && (
                                <p className="mt-2.5 m-0 whitespace-pre-wrap">
                                  <strong>{copy.extraLabel}</strong> {form.customFeatures.trim()}
                                </p>
                              )}
                            </div>
                          </div>
                        ) : (
                          <pre
                            className={`rounded-xl border p-4 text-[12.5px] leading-relaxed font-mono overflow-x-auto whitespace-pre-wrap m-0 max-h-[420px] ${cardCls}`}
                          >
                            {markdown}
                          </pre>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopy}
                            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-[12.5px] font-semibold cursor-pointer ${chipIdleCls}`}
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-[#00AA6C]" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownload('md')}
                            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-[12.5px] font-semibold cursor-pointer ${chipIdleCls}`}
                          >
                            <Download className="w-3.5 h-3.5" /> {copy.downloadMd}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownload('txt')}
                            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-[12.5px] font-semibold cursor-pointer ${chipIdleCls}`}
                          >
                            <FileText className="w-3.5 h-3.5" /> {copy.downloadTxt}
                          </button>
                        </div>

                        {sendState.status === 'error' && (
                          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-[13px] space-y-2.5">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                              <p className="m-0 leading-relaxed">{sendState.message}</p>
                            </div>
                            {sendState.isNotConfigured && (
                              <a
                                href={buildMailtoFallbackUrl(form, OWNER.email)}
                                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#00AA6C] text-white text-[12.5px] font-semibold no-underline hover:opacity-90 ml-6"
                              >
                                <Mail className="w-3.5 h-3.5" /> {copy.fallbackMailBtn}
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {errorMsg && (
                  <div className="mt-5 flex items-center gap-2 rounded-lg border border-red-500/35 bg-red-500/10 px-4 py-3 text-[13px] text-red-500 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="mt-9 flex flex-col items-center gap-3">
                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className={`w-full max-w-[360px] h-12 rounded-full border-0 text-[15px] font-bold cursor-pointer transition-all active:scale-[0.99] ${pillBtnCls}`}
                    >
                      {copy.nextBtn}
                    </button>
                  ) : (
                    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={goBack}
                        disabled={sendState.status === 'sending'}
                        className={`w-full sm:w-auto h-12 px-6 rounded-full border text-[14px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 ${chipIdleCls}`}
                      >
                        <ArrowLeft className="w-4 h-4" /> {copy.editBackBtn}
                      </button>
                      <button
                        type="button"
                        onClick={handleSendPrd}
                        disabled={sendState.status === 'sending'}
                        className={`w-full sm:flex-1 max-w-[360px] h-12 rounded-full border-0 text-[15px] font-bold cursor-pointer inline-flex items-center justify-center gap-2 transition-all disabled:opacity-60 ${pillBtnCls}`}
                      >
                        {sendState.status === 'sending' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{copy.sendingBtn}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>{copy.sendBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* RIGHT COLUMN — Sticky Live Summary Sidebar */}
          <aside className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            <div className={`rounded-2xl border overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] ${cardCls}`}>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-[17px] font-bold leading-snug tracking-[-0.015em] m-0">
                      {form.projectName.trim() || copy.sideDefaultProject}
                    </h2>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                        <span className={mutedCls}>
                          {lang === 'id' ? 'Kelengkapan' : 'Progress'}
                        </span>
                        <span className="font-bold text-[#00AA6C]">{completionPct}%</span>
                      </div>
                      <div
                        className={`h-1.5 w-full rounded-full overflow-hidden ${
                          isDay ? 'bg-[#E5E5E5]' : 'bg-[#26262A]'
                        }`}
                      >
                        <motion.div
                          className="h-full rounded-full bg-[#00AA6C] origin-left"
                          initial={false}
                          animate={{ scaleX: completionPct / 100 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                    <p className={`text-[12.5px] mt-2 m-0 ${mutedCls}`}>
                      {copy.sideBy}{' '}
                      <span className="underline">
                        {form.clientName.trim() || copy.sideDefaultClient}
                      </span>
                    </p>
                  </div>
                  <img
                    src="/fa-logo.png"
                    alt="FA Studio"
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-black/10"
                  />
                </div>

                <div className={`mt-5 pt-4 border-t space-y-2.5 text-[13px] ${borderCls}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className={mutedCls}>{copy.sidePlatform}</span>
                    <span className="font-semibold text-right">
                      {serviceLabels.length > 0
                        ? copy.sideSelected(serviceLabels.length)
                        : copy.sideNotChosen}
                    </span>
                  </div>
                  {serviceLabels.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {serviceLabels.map((lbl) => (
                        <motion.span
                          key={lbl}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                            isDay
                              ? 'bg-[#00AA6C]/10 border-[#00AA6C]/25 text-[#046C4E]'
                              : 'bg-[#00AA6C]/15 border-[#00AA6C]/30 text-[#6EE7B7]'
                          }`}
                        >
                          {lbl}
                        </motion.span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-4">
                    <span className={mutedCls}>{copy.sideFeatures}</span>
                    <span className="font-semibold text-right">
                      {featureLabels.length > 0
                        ? copy.sideFeatureCount(featureLabels.length)
                        : copy.sideOptional}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={mutedCls}>{copy.sideTime}</span>
                    <span className="font-semibold text-right">{timelineLabel}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={mutedCls}>{copy.sideEmail}</span>
                    <span className="font-semibold text-right truncate max-w-[190px]">
                      {form.clientEmail.trim() || '-'}
                    </span>
                  </div>
                </div>

                <div className={`mt-4 pt-4 border-t flex items-start gap-2.5 text-[12.5px] leading-snug ${borderCls}`}>
                  <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span>
                    <strong>{copy.sideFreeConsult}</strong> {copy.sideFreeSub}
                  </span>
                </div>
              </div>

              <div className={`px-5 sm:px-6 py-4 space-y-1.5 text-[13px] ${cardFootCls}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={mutedCls}>{copy.sideSession}</span>
                  <span className="font-semibold text-[#00AA6C]">{copy.sideFree}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-[15px] pt-1">
                  <span className="font-bold">{copy.sideBudget}</span>
                  <span className="font-bold">{budgetLabel}</span>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border p-5 space-y-3 ${cardCls}`}>
              <h3 className="text-[15.5px] font-bold tracking-[-0.015em] m-0">
                {copy.trustTitle}
              </h3>
              <ul className="m-0 p-0 list-none space-y-2.5 text-[13px]">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span className={mutedCls}>{copy.trust1}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span className={mutedCls}>{copy.trust2}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span className={mutedCls}>{copy.trust3}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default PrdBuilderPage;
