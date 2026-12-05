import React from 'react';
import {
  Check,
  Download,
  Gem,
  Rocket,
  ShieldCheck,
  Star,
  Users,
  Wifi,
} from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';
import { DOWNLOAD_URL } from '../constants';

interface WhyChooseAndStatsSectionProps {
  onOpenDownload: () => void;
}

const BENEFITS_RIGHT = [
  'إدارة شاملة لشبكتك',
  'واجهة عصرية وسهلة',
  'أداء سريع ومستقر',
];

const BENEFITS_LEFT = [
  'مناسب لجميع إصدارات أندرويد',
  'دعم فني متواصل',
  'فترة تجريبية مجانية لمدة 7 أيام',
];

export const WhyChooseAndStatsSection: React.FC<WhyChooseAndStatsSectionProps> = ({
  onOpenDownload,
}) => {
  return (
    <section className="relative pt-8 sm:pt-12">
      {/* Upper Split: Checklist & Tilted Phone Graphic */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Right Side (7 cols in RTL): Title Ribbon & 2-Column Checklist */}
          <div className="lg:col-span-7 order-1">
            {/* Blue Slanted Ribbon Title */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 ribbon-banner-blue px-4 sm:px-7 py-2 sm:py-2.5 rounded-xl text-white font-extrabold text-sm sm:text-2xl shadow-lg mb-6 sm:mb-7 max-w-full">
              <Gem className="w-5 h-5 sm:w-6 sm:h-6 text-sky-200 shrink-0" />
              <span className="leading-snug">لماذا تختار تطبيق ABOTALAL CARDS ؟</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {/* Right Column */}
              <div className="space-y-4">
                {BENEFITS_RIGHT.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E5222C] to-[#B80D24] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/25">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Left Column */}
              <div className="space-y-4">
                {BENEFITS_LEFT.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E5222C] to-[#B80D24] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/25">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-slate-100">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Left Side (5 cols in RTL): Tilted Phone + Red/Silver Swoosh + Shield & WiFi */}
          <div className="lg:col-span-5 order-2 flex items-center justify-center relative py-4 sm:py-6 overflow-hidden sm:overflow-visible">
            <div className="relative w-full max-w-[300px] sm:max-w-[370px] h-[230px] sm:h-[250px] flex items-center justify-center mx-auto">
              {/* Sweeping Red & Silver 3D Orbit Swoosh */}
              <svg
                viewBox="0 0 380 200"
                className="absolute inset-0 w-full h-full pointer-events-none"
                fill="none"
              >
                <defs>
                  <linearGradient id="swooshRed" x1="0" y1="100" x2="380" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9B0A1B" />
                    <stop offset="50%" stopColor="#E11D2E" />
                    <stop offset="100%" stopColor="#B80D24" />
                  </linearGradient>
                </defs>
                <path
                  d="M25 110 C25 165 340 175 355 125 C368 85 270 65 215 72"
                  stroke="#E2E8F0"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M18 118 C15 178 338 190 362 136"
                  stroke="url(#swooshRed)"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>

              {/* Floating Blue Shield Badge */}
              <div className="absolute left-3 sm:left-8 top-3 sm:top-4 z-20 animate-float-slow">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#0066FF] to-[#003A96] flex items-center justify-center shadow-xl border-2 border-white/60">
                  <ShieldCheck className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                </div>
              </div>

              {/* Floating Wi-Fi Signal */}
              <div className="absolute left-0 sm:left-2 top-20 sm:top-24 z-20">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-sky-100 dark:bg-sky-900/60 flex items-center justify-center shadow-md border border-sky-200 dark:border-sky-700">
                  <Wifi className="w-5 h-5 sm:w-6 sm:h-6 text-[#0052CC] dark:text-sky-300" />
                </div>
              </div>

              {/* Tilted Branded Smartphone */}
              <div className="relative z-10 w-[160px] sm:w-[205px] h-[200px] sm:h-[225px] -rotate-[16deg] rounded-[24px] sm:rounded-[26px] bg-[#0B1426] p-1.5 sm:p-2 phone-shadow translate-x-2 sm:translate-x-6">
                <div className="w-full h-full rounded-[18px] sm:rounded-[20px] bg-gradient-to-b from-[#012970] via-[#0441A6] to-[#0651C7] flex flex-col items-center justify-center text-white relative overflow-hidden">
                  <BrandLogoMark className="w-12 h-12 sm:w-14 sm:h-14 -mt-3" />
                  <div className="text-base sm:text-lg font-black leading-none mt-1.5">ابوطلال</div>
                  <div className="text-[9px] sm:text-[10px] font-bold tracking-wider text-blue-100 mt-0.5" dir="ltr">
                    TALAL CARDS
                  </div>
                  <svg viewBox="0 0 220 45" preserveAspectRatio="none" className="absolute bottom-0 inset-x-0 w-full h-8 sm:h-9">
                    <path d="M0 18 Q105 4 220 26 L220 45 L0 45 Z" fill="#D91E2A" />
                    <path d="M0 28 Q115 16 220 34 L220 45 L0 45 Z" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Integrated Navy Stats & Red Download CTA Bar */}
      <div className="relative mt-2">
        <div className="bg-gradient-to-l from-[#02205E] via-[#063A95] to-[#022368] text-white overflow-hidden">
          <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Red CTA Block (Right side in RTL, 5 cols) */}
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-5 ribbon-banner-red px-6 sm:px-8 py-6 flex items-center justify-center lg:justify-start gap-4 text-right hover:brightness-110 transition-all lg:rounded-tl-[44px] shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-white leading-snug">
                  ابدأ الآن .. وجرّب التطبيق مجاناً 7 أيام
                </div>
                <div className="text-xs sm:text-sm font-semibold text-red-100 mt-0.5">
                  واستمتع بكل المزايا والخصائص الرائعة خلال الفترة التجريبية
                </div>
              </div>
            </a>

            {/* 3 Stats Columns (Left side in RTL, 7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-3 divide-x divide-x-reverse divide-white/20 py-4 sm:py-5 px-2 sm:px-6 items-center text-center">
              {/* Downloads */}
              <div className="px-1.5 sm:px-2">
                <Download className="w-5 h-5 sm:w-6 sm:h-6 mx-auto text-blue-200 mb-1" />
                <div className="text-base sm:text-2xl font-black tabular-nums whitespace-nowrap">100+ ألف</div>
                <div className="text-[11px] sm:text-sm font-semibold text-blue-100">عملية تحميل</div>
              </div>

              {/* Rating */}
              <div className="px-1.5 sm:px-2">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 mx-auto text-[#FFD100] fill-[#FFD100] mb-1" />
                <div className="text-base sm:text-2xl font-black tabular-nums whitespace-nowrap">4.8</div>
                <div className="text-[11px] sm:text-sm font-semibold text-blue-100">تقييم عالي</div>
              </div>

              {/* Happy Users */}
              <div className="px-1.5 sm:px-2">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 mx-auto text-blue-200 mb-1" />
                <div className="text-base sm:text-2xl font-black tabular-nums whitespace-nowrap">50+ ألف</div>
                <div className="text-[11px] sm:text-sm font-semibold text-blue-100">مستخدم سعيد</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
