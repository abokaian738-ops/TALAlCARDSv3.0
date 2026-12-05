import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Globe,
  Headphones,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';
import type { ScreenshotItem } from './ScreenshotsCarousel';

export type ActiveModalType =
  | null
  | { type: 'download' }
  | { type: 'qr' }
  | { type: 'pricing' }
  | { type: 'support' }
  | { type: 'contact' }
  | { type: 'screenshot'; screen: ScreenshotItem };

interface ModalsProps {
  modal: ActiveModalType;
  onClose: () => void;
  onOpenDownload: () => void;
}

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onOpenDownload }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    setDownloading(false);
    setDownloadProgress(0);
    setDownloadComplete(false);
    setFormError('');
    setFormSent(false);
  }, [modal]);

  useEffect(() => {
    if (!downloading) return;
    const timer = window.setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          setDownloading(false);
          setDownloadComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
    return () => window.clearInterval(timer);
  }, [downloading]);

  if (!modal) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setFormError('يرجى تعبئة الاسم ورقم الهاتف والرسالة للمتابعة.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('يرجى إدخال رقم هاتف صحيح.');
      return;
    }
    setFormError('');
    setFormSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#0E182E] border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-l from-[#003A96] to-[#0058D6] px-5 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandLogoMark className="w-8 h-8 shrink-0" />
            <h2 className="text-sm sm:text-lg font-extrabold truncate">
              {modal.type === 'download' && 'تحميل تطبيق ABOTALAL CARDS'}
              {modal.type === 'qr' && 'امسح رمز الاستجابة السريعة'}
              {modal.type === 'pricing' && 'الأسعار والباقات'}
              {modal.type === 'support' && 'الدعم الفني والمساعدة'}
              {modal.type === 'contact' && 'تواصل معنا'}
              {modal.type === 'screenshot' && modal.screen.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          {modal.type === 'download' && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-extrabold text-[#003B95] dark:text-sky-400" dir="ltr">
                    AbotalalCards_v3.0.apk
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    الحجم: 27 MB · متوافق مع Android 7.0+ · تجربة مجانية 7 أيام
                  </div>
                </div>
                <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
              </div>

              {!downloading && !downloadComplete && (
                <button
                  type="button"
                  onClick={() => setDownloading(true)}
                  className="w-full py-3.5 px-6 rounded-xl ribbon-banner-red text-white font-extrabold flex items-center justify-center gap-2.5 hover:brightness-110 transition-all cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>بدء التحميل المباشر (APK)</span>
                </button>
              )}

              {downloading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>جاري تجهيز الحزمة...</span>
                    <span className="tabular-nums">{downloadProgress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-[#0052CC] to-[#E11D2E] transition-all duration-150"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {downloadComplete && (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex items-center gap-3 text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                  <div className="text-xs sm:text-sm font-bold">
                    اكتمل تجهيز ملف التثبيت بنجاح! يمكنك التثبيت على هاتفك الأندرويد مباشرة.
                  </div>
                </div>
              )}

              <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                خطوات التثبيت: افتح ملف الـ APK بعد التحميل، واسمح بالتثبيت من المصادر الموثوقة إذا طُلب منك ذلك، ثم سجل الدخول لراوتر MikroTik عبر IP أو Domain.
              </div>
            </div>
          )}

          {modal.type === 'qr' && (
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-inner">
                <QrCode className="w-40 h-40 sm:w-44 sm:h-44 text-slate-900" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                وجّه كاميرا هاتفك لمسح الرمز وتحميل تطبيق ABOTALAL CARDS مباشرة
              </p>
              <button
                type="button"
                onClick={onOpenDownload}
                className="px-6 py-2.5 rounded-xl ribbon-banner-red text-white font-bold text-sm cursor-pointer"
              >
                أو اضغط للتحميل المباشر
              </button>
            </div>
          )}

          {modal.type === 'pricing' && (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-[#0052CC] dark:border-sky-500 bg-blue-50/60 dark:bg-sky-950/30 p-5 text-center">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0047AB] dark:text-sky-300 mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>النسخة الكاملة</span>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white">
                  مجاني بالكامل
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  بدون اشتراكات شهرية أو رسوم مخفية لجميع أصحاب الشبكات
                </p>
              </div>
              <ul className="space-y-2.5 text-sm font-bold text-slate-700 dark:text-slate-200">
                {[
                  'إدارة غير محدودة لراوترات MikroTik (v6 & v7)',
                  'نظام اليوزر منجر والهوتسبوت بالكامل',
                  'مراقبة حية للمستخدمين النشطين والمنافذ',
                  'دعم فني متواصل وتحديثات دورية مجانية',
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onOpenDownload}
                className="w-full py-3 rounded-xl ribbon-banner-red text-white font-extrabold cursor-pointer"
              >
                تحميل النسخة المجانية الآن
              </button>
            </div>
          )}

          {(modal.type === 'support' || modal.type === 'contact') && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:700897775"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0052CC] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#0052CC] dark:text-sky-400 shrink-0" />
                  <div className="text-right">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">هاتف الدعم 1</div>
                    <div className="text-sm font-extrabold tabular-nums" dir="ltr">700897775</div>
                  </div>
                </a>
                <a
                  href="tel:778215553"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0052CC] transition-colors"
                >
                  <Headphones className="w-5 h-5 text-[#0052CC] dark:text-sky-400 shrink-0" />
                  <div className="text-right">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold">هاتف الدعم 2</div>
                    <div className="text-sm font-extrabold tabular-nums" dir="ltr">778215553</div>
                  </div>
                </a>
              </div>

              <a
                href="https://www.facebook.com/abotalal.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0052CC] transition-colors text-xs sm:text-sm font-bold"
              >
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#0052CC] dark:text-sky-400" />
                  <span>صفحة فيسبوك الرسمية</span>
                </span>
                <span className="text-[#0052CC] dark:text-sky-400" dir="ltr">abotalal.dz</span>
              </a>

              {formSent ? (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <div className="font-extrabold text-sm text-emerald-800 dark:text-emerald-200">
                    تم استلام رسالتك بنجاح!
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">
                    سيتواصل معك فريق الدعم الفني م / ابوطلال في أقرب وقت.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="الاسم الكامل"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]"
                    />
                    <input
                      type="tel"
                      placeholder="رقم الهاتف"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="اكتب استفسارك أو مشكلتك الفنية هنا..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]"
                  />
                  {formError && (
                    <div className="text-xs font-bold text-rose-600 dark:text-rose-400">
                      {formError}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl ribbon-banner-blue text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال الرسالة</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {modal.type === 'screenshot' && (
            <div className="flex flex-col items-center space-y-4">
              <div className="w-[220px] sm:w-[255px] aspect-[9/20] rounded-[28px] bg-[#0B1426] p-2 shadow-2xl">
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-white">
                  <img
                    src={modal.screen.imageSrc}
                    alt={modal.screen.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenDownload}
                className="px-7 py-2.5 rounded-xl ribbon-banner-red text-white font-extrabold text-sm cursor-pointer"
              >
                جرب التطبيق مجاناً لمدة 7 أيام
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
