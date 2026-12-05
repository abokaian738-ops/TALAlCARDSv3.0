import React from 'react';
import {
  ArrowRight,
  Check,
  Crown,
  Download,
  Gift,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';
import { DOWNLOAD_URL, WHATSAPP_NUMBER } from '../constants';

interface PricingPageProps {
  onBackHome: () => void;
  onOpenDownload: () => void;
}

interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  priceNote?: string;
  devicesText: string;
  deviceCount: number;
  highlight?: 'popular' | 'vip';
  badgeLabel?: string;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: '1m',
    name: 'الباقة الشهرية',
    duration: 'لمدة شهر',
    price: '2,000',
    devicesText: 'استخدام على جهاز واحد',
    deviceCount: 1,
    features: [
      'إدارة كاملة لراوترات MikroTik',
      'نظام اليوزر منجر والهوتسبوت',
      'مراقبة المستخدمين النشطين والمنافذ',
      'دعم فني متواصل عبر واتساب',
    ],
  },
  {
    id: '3m',
    name: 'باقة 3 أشهر',
    duration: 'لمدة 3 أشهر',
    price: '4,500',
    devicesText: 'استخدام على جهاز واحد',
    deviceCount: 1,
    features: [
      'توفير إضافي مقارنة بالباقة الشهرية',
      'إدارة كاملة لراوترات MikroTik',
      'نظام اليوزر منجر والهوتسبوت',
      'تحديثات مستمرة ودعم فني مباشر',
    ],
  },
  {
    id: '6m',
    name: 'باقة 6 أشهر',
    duration: 'لمدة 6 أشهر',
    price: '6,000',
    devicesText: 'إمكانية استخدام التطبيق على 2 أجهزة',
    deviceCount: 2,
    highlight: 'popular',
    badgeLabel: 'الأكثر طلباً',
    features: [
      'تشغيل التطبيق على جهازين في نفس الوقت',
      'إدارة غير محدودة للراوترات والكروت',
      'مراقبة حية لأداء المعالج والذاكرة',
      'أولوية في الدعم الفني والتحديثات',
    ],
  },
  {
    id: '1y',
    name: 'الباقة السنوية',
    duration: 'لمدة سنة كاملة',
    price: '12,000',
    devicesText: 'إمكانية استخدام التطبيق على 3 أجهزة',
    deviceCount: 3,
    features: [
      'تشغيل التطبيق على 3 أجهزة بكل مرونة',
      'صلاحية كاملة لمدة 12 شهراً متواصلة',
      'نسخ احتياطي ومزامنة لبيانات الدخول',
      'دعم فني متميز وأولوية في المزايا الجديدة',
    ],
  },
  {
    id: 'lifetime',
    name: 'باقة مدى الحياة',
    duration: 'اشتراك دائم · دفعة واحدة',
    price: '30,000',
    priceNote: '30 ألف ريال يمني',
    devicesText: 'إمكانية استخدام التطبيق على 5 أجهزة',
    deviceCount: 5,
    highlight: 'vip',
    badgeLabel: 'الباقة الذهبية VIP',
    features: [
      'تفعيل دائم مدى الحياة بدون تجديد',
      'إمكانية استخدام التطبيق على 5 أجهزة',
      'جميع التحديثات المستقبلية مجاناً',
      'دعم فني خاص ومباشر على مدار الساعة',
    ],
  },
];

function buildWhatsappLink(plan: PricingPlan): string {
  const message = `السلام عليكم م/ ابوطلال، أرغب بالاشتراك في تطبيق ABOTALAL CARDS:\n• الباقة: ${plan.name} (${plan.duration})\n• السعر: ${plan.price} ريال يمني\n• الأجهزة: ${plan.devicesText}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  onBackHome,
  onOpenDownload,
}) => {
  const standardPlans = PLANS.slice(0, 3);
  const premiumPlans = PLANS.slice(3);

  const renderPlanCard = (plan: PricingPlan) => {
    const isVip = plan.highlight === 'vip';
    const isPopular = plan.highlight === 'popular';

    return (
      <div
        key={plan.id}
        className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-200 ${
          isVip
            ? 'bg-gradient-to-br from-[#021B57] via-[#05368F] to-[#022061] text-white shadow-2xl ring-2 ring-[#FFD100]/80'
            : isPopular
            ? 'bg-white dark:bg-[#0E182E] text-slate-900 dark:text-slate-100 material-card-elevation ring-2 ring-[#0052CC] dark:ring-sky-400'
            : 'bg-white dark:bg-[#0E182E] text-slate-900 dark:text-slate-100 material-card-elevation border border-slate-200/80 dark:border-slate-800'
        }`}
      >
        {/* Top Highlight Ribbon */}
        {plan.badgeLabel && (
          <div className="flex justify-center -mt-10 mb-4">
            <span
              className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-black shadow-md ${
                isVip
                  ? 'bg-gradient-to-l from-[#D97706] to-[#FFD100] text-slate-950'
                  : 'ribbon-banner-blue text-white'
              }`}
            >
              {isVip ? <Crown className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-[#FFD100]" />}
              <span>{plan.badgeLabel}</span>
            </span>
          </div>
        )}

        <div>
          {/* Plan Title & Duration */}
          <div className="text-center">
            <h3
              className={`text-xl sm:text-2xl font-black ${
                isVip ? 'text-white' : 'text-[#003B95] dark:text-white'
              }`}
            >
              {plan.name}
            </h3>
            <p
              className={`text-sm font-bold mt-1 ${
                isVip ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {plan.duration}
            </p>
          </div>

          {/* Price Block */}
          <div
            className={`my-5 py-4 px-3 rounded-2xl text-center ${
              isVip
                ? 'bg-white/10 border border-white/15 backdrop-blur-sm'
                : 'bg-[#F4F7FC] dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800'
            }`}
          >
            <div className="flex items-baseline justify-center gap-1.5">
              <span
                className={`text-3xl sm:text-4xl font-black tabular-nums ${
                  isVip ? 'text-[#FFD100]' : 'text-[#0047AB] dark:text-sky-400'
                }`}
              >
                {plan.price}
              </span>
              <span
                className={`text-sm sm:text-base font-extrabold ${
                  isVip ? 'text-white' : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                ريال يمني
              </span>
            </div>
            {plan.priceNote && (
              <div className="text-xs font-bold text-blue-100 mt-1">{plan.priceNote}</div>
            )}
          </div>

          {/* Devices Highlight Box */}
          <div
            className={`mb-5 px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold ${
              isVip
                ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
                : plan.deviceCount > 1
                ? 'bg-blue-50 dark:bg-sky-950/50 border border-blue-200 dark:border-sky-800 text-[#0047AB] dark:text-sky-300'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>{plan.devicesText}</span>
          </div>

          {/* Features List */}
          <ul className="space-y-2.5 mb-7">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    isVip
                      ? 'bg-[#FFD100] text-slate-950'
                      : 'bg-emerald-500 text-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                <span className={isVip ? 'text-blue-50' : 'text-slate-700 dark:text-slate-200'}>
                  {feat}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* WhatsApp Subscribe Button */}
        <a
          href={buildWhatsappLink(plan)}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98] ${
            isVip
              ? 'bg-gradient-to-l from-[#16A34A] to-[#22C55E] text-white shadow-emerald-900/30'
              : 'ribbon-banner-red text-white shadow-red-600/20'
          }`}
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span>اشترك الآن عبر واتساب</span>
        </a>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] dark:bg-[#060D1C] transition-colors duration-200">
      {/* Top Royal Blue Hero Header for Pricing Page */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#021B57] via-[#063B9A] to-[#022061] dark:from-[#020B24] dark:via-[#04235E] dark:to-[#021138] text-white pt-6 pb-20 sm:pt-8 sm:pb-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#1C74FF]/25 blur-[100px]" />
          <div className="absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full bg-[#00A3FF]/15 blur-[90px]" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar Back Button */}
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white text-sm font-extrabold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowRight className="w-4 h-4" />
              <span>رجوع إلى الرئيسية</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-blue-100">
              <ShieldCheck className="w-4 h-4 text-[#FFD100]" />
              <span>تفعيل فوري وآمن عبر الدعم المباشر</span>
            </div>
          </div>

          {/* Center Title & 7-Day Free Trial Highlight */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-3">
              <BrandLogoMark className="w-14 h-14 shadow-xl" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              باقات الاشتراك والأسعار
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-blue-100 font-medium">
              خطط مرنة تناسب جميع أصحاب الشبكات لإدارة راوترات <span className="font-bold text-white">MikroTik</span> بكل احترافية
            </p>

            {/* 7-Day Free Trial Banner */}
            <div className="mt-6 bg-white/10 backdrop-blur-md border border-[#FFD100]/45 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-right shadow-xl">
              <div className="flex items-center gap-3.5 text-center sm:text-right flex-col sm:flex-row">
                <div className="w-12 h-12 rounded-2xl bg-[#FFD100] text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-black text-[#FFD100]">
                    فترة تجريبية مجانية لمدة 7 أيام
                  </div>
                  <p className="text-xs sm:text-sm text-blue-100 font-semibold mt-0.5">
                    حمّل التطبيق الآن وجرّب جميع الخصائص مجاناً لمدة أسبوع كامل قبل الاشتراك
                  </p>
                </div>
              </div>

              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ribbon-banner-red text-white text-sm font-extrabold shrink-0 hover:brightness-110 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>تحميل التجربة المجانية</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Curved Divider */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-10 sm:h-16">
            <path
              d="M0,25 C360,82 720,65 1120,25 C1280,10 1380,22 1440,32 L1440,80 L0,80 Z"
              fill="#D91E2A"
            />
            <path
              d="M0,42 C380,88 740,72 1140,35 C1290,22 1380,34 1440,44 L1440,80 L0,80 Z"
              className="fill-[#F4F7FC] dark:fill-[#060D1C] transition-colors duration-200"
            />
          </svg>
        </div>
      </section>

      {/* Plans Grid Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Row 1: 1 Month, 3 Months, 6 Months */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {standardPlans.map(renderPlanCard)}
        </div>

        {/* Row 2: 1 Year (3 devices) & Lifetime (5 devices) */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 max-w-4xl mx-auto items-stretch">
          {premiumPlans.map(renderPlanCard)}
        </div>

        {/* Bottom Info & Back to Home Action */}
        <div className="mt-12 bg-white dark:bg-[#0E182E] border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 material-card-elevation text-center sm:text-right">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-[#003B95] dark:text-white">
              هل تحتاج مساعدة في اختيار الباقة المناسبة؟
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 font-semibold">
              تواصل مباشرة مع م / ابوطلال عبر واتساب على الرقم{' '}
              <span className="font-black text-[#0047AB] dark:text-sky-400 tabular-nums" dir="ltr">
                778215553
              </span>{' '}
              لتفعيل اشتراكك فوراً.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'السلام عليكم، أرغب بالاستفسار عن باقات الاشتراك في تطبيق ABOTALAL CARDS'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:brightness-105 text-white text-sm font-extrabold shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصل عبر واتساب</span>
            </a>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ribbon-banner-blue text-white text-sm font-extrabold shadow-md hover:brightness-110 transition-all cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>رجوع إلى الرئيسية</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
