import React, { useState } from 'react';
import { ArrowLeft, Download, Gauge, Package } from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';
import { DOWNLOAD_URL } from '../constants';

interface HeroSectionProps {
  onOpenDownload: () => void;
  onOpenQr: () => void;
  onNavigateFeatures: () => void;
}

type FocusedPhone = 'routers' | 'login' | 'dashboard';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDownload,
  onOpenQr,
}) => {
  const [focusedPhone, setFocusedPhone] = useState<FocusedPhone>('login');

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#021B57] via-[#063B9A] to-[#022061] dark:from-[#020B24] dark:via-[#04235E] dark:to-[#021138] text-white pt-8 pb-20 sm:pt-14 sm:pb-28 lg:pt-12 lg:pb-32"
    >
      {/* Atmospheric Network Mesh & Tower Background */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#1C74FF]/25 blur-[110px]" />
        <div className="absolute top-12 left-10 w-[440px] h-[440px] rounded-full bg-[#00A3FF]/15 blur-[100px]" />

        <svg
          className="absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#60A5FA" strokeWidth="1" fill="none">
            <path d="M80 90 L260 150 L410 70 L580 180 L760 110 L980 200 L1180 90 L1380 160" />
            <path d="M120 340 L280 260 L470 370 L660 280 L890 380 L1100 260 L1320 340" />
            <path d="M260 150 L280 260 L580 180 L660 280 L980 200 L890 380" />
            <path d="M410 70 L470 370 M760 110 L660 280 M1180 90 L1100 260" />
          </g>
          <g fill="#93C5FD">
            {[
              [80, 90],
              [260, 150],
              [410, 70],
              [580, 180],
              [760, 110],
              [980, 200],
              [1180, 90],
              [1380, 160],
              [280, 260],
              [470, 370],
              [660, 280],
              [890, 380],
              [1100, 260],
              [1320, 340],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3" />
            ))}
          </g>
        </svg>

        <svg
          className="hidden sm:block absolute -right-8 top-4 w-72 sm:w-96 h-auto opacity-20"
          viewBox="0 0 260 400"
          fill="none"
        >
          <path
            d="M130 30 L85 380 M130 30 L175 380 M108 180 L152 180 M98 250 L162 250 M90 320 L170 320 M114 120 L146 120 M98 250 L152 180 M162 250 L108 180 M90 320 L162 250 M170 320 L98 250"
            stroke="#93C5FD"
            strokeWidth="2.5"
          />
          <circle cx="130" cy="30" r="6" fill="#60A5FA" />
          <path d="M100 20 A36 36 0 0 0 100 55" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M84 10 A54 54 0 0 0 84 65" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <path d="M160 20 A36 36 0 0 1 160 55" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M176 10 A54 54 0 0 1 176 65" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
          {/* Right Column: Headline, CTA, QR, Metadata (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-right order-1">
            {/* Red Slanted Tag: تحميل تطبيق */}
            <div className="inline-block relative mb-3">
              <div className="ribbon-banner-red px-6 sm:px-7 py-1.5 rounded-lg -skew-x-12 shadow-lg border border-red-400/30">
                <span className="block skew-x-12 text-base sm:text-xl font-extrabold tracking-wide text-white">
                  تحميل تطبيق
                </span>
              </div>
            </div>

            {/* Big English App Title */}
            <h1
              className="text-3xl sm:text-5xl xl:text-[54px] font-black tracking-tight text-white leading-[1.1] drop-shadow-md"
              dir="ltr"
            >
              ABOTALAL CARDS
            </h1>

            {/* Arabic Tagline with Gold Highlight */}
            <p className="mt-2.5 text-xl sm:text-3xl font-extrabold leading-snug text-white text-balance">
              إدارة شبكتك أصبح أسهل <span className="text-[#FFD100]">وأذكى</span>
            </p>

            {/* Concrete Value Proposition */}
            <p className="mt-3 text-sm sm:text-lg text-blue-100/95 font-medium max-w-lg leading-relaxed px-2 sm:px-0">
              تطبيق متكامل لإدارة راوترات <span className="font-bold text-white">MikroTik</span>
              <br />
              ونظام اليوزر منجر والهوتسبوت بكل احترافية
            </p>

            {/* Primary CTA Button + Arrow + QR Code */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-5">
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-3 sm:gap-4 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full ribbon-banner-red hero-button-glow hover:brightness-110 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <div className="text-right">
                  <div className="text-base sm:text-xl font-extrabold text-white leading-tight whitespace-nowrap">
                    تحميل التطبيق الآن
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-[#FFD100] text-center">
                    فترة تجريبية مجانية لمدة 7 أيام
                  </div>
                </div>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
                  <Download className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2.5]" />
                </div>
              </a>

              {/* Connecting Arrow */}
              <ArrowLeft className="hidden sm:block w-5 h-5 text-red-300/90 shrink-0" />

              {/* Scannable QR Card */}
              <button
                type="button"
                onClick={onOpenQr}
                className="group bg-white rounded-xl p-1.5 sm:p-2 shadow-xl hover:scale-105 transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD100]"
                title="اضغط لتكبير رمز QR"
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg p-1 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900">
                    <path
                      d="M5 5h26v26H5zM10 10v16h16V10zM14 14h8v8h-8zM69 5h26v26H69zM74 10v16h16V10zM78 14h8v8h-8zM5 69h26v26H5zM10 74v16h16V74zM14 78h8v8h-8z"
                      fill="currentColor"
                    />
                    <path
                      d="M36 6h6v6h-6zM48 6h10v6H48zM36 16h12v6H36zM56 16h6v10h-6zM42 26h8v6h-8zM6 36h6v10H6zM18 38h10v6H18zM34 36h6v6h-6zM66 36h8v6h-8zM82 36h12v6H82zM10 52h14v6H10zM66 50h6v12h-6zM78 48h10v6H78zM90 56h6v10h-6zM38 66h6v10h-6zM50 66h12v6H50zM68 68h8v8h-8zM82 70h12v6H82zM36 82h10v12H36zM52 80h8v6h-8zM64 84h14v10H64zM84 82h10v12H84z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BrandLogoMark className="w-6 h-6 rounded-md shadow-sm" />
                  </div>
                </div>
                <div className="text-[10px] sm:text-[11px] font-extrabold text-[#002D7A] text-center mt-1 leading-none">
                  امسح الكود
                </div>
              </button>
            </div>

            {/* 3 Spec Cards: Android / v1.0.0 / 27 MB */}
            <div className="mt-6 sm:mt-7 grid grid-cols-3 gap-2 sm:gap-3.5 w-full max-w-[470px]">
              {/* Android */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-2 bg-[#042466]/80 border border-white/15 backdrop-blur-sm rounded-xl px-2 py-2 sm:px-3 sm:py-2.5 shadow-md">
                <div className="text-right min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-blue-200 font-semibold leading-tight truncate">
                    متوافق مع
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white" dir="ltr">
                    Android
                  </div>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-7 sm:h-7 shrink-0 text-[#84CC16]" fill="currentColor">
                  <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
                </svg>
              </div>

              {/* Version */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-2 bg-[#042466]/80 border border-white/15 backdrop-blur-sm rounded-xl px-2 py-2 sm:px-3 sm:py-2.5 shadow-md">
                <div className="text-right min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-blue-200 font-semibold leading-tight truncate">
                    الإصدار
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums" dir="ltr">
                    v3.0
                  </div>
                </div>
                <Gauge className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-blue-200" />
              </div>

              {/* Size */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-2 bg-[#042466]/80 border border-white/15 backdrop-blur-sm rounded-xl px-2 py-2 sm:px-3 sm:py-2.5 shadow-md">
                <div className="text-right min-w-0">
                  <div className="text-[10px] sm:text-[11px] text-blue-200 font-semibold leading-tight truncate">
                    حجم التطبيق
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white tabular-nums" dir="ltr">
                    27 MB
                  </div>
                </div>
                <Package className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-blue-200" />
              </div>
            </div>
          </div>

          {/* Left Column: 3 Interactive Overlapping 3D Phone Mockups Using Real App Screenshots */}
          <div className="lg:col-span-6 order-2 flex items-center justify-center relative py-2 sm:py-4">
            <div className="relative flex items-center justify-center w-full max-w-[320px] sm:max-w-[540px] h-[290px] sm:h-[430px] mx-auto">
              {/* Phone 1 (Right-Back): Dashboard / الحالة الآن */}
              <button
                type="button"
                onClick={() => setFocusedPhone('dashboard')}
                aria-label="معاينة لوحة التحكم الرئيسية"
                className={`absolute right-0 sm:right-4 top-5 sm:top-6 w-[124px] sm:w-[190px] aspect-[9/19.5] rounded-[20px] sm:rounded-[28px] bg-[#0B1426] p-1 sm:p-2 phone-shadow transition-all duration-300 cursor-pointer ${
                  focusedPhone === 'dashboard'
                    ? 'z-40 scale-105 rotate-0 -translate-y-2'
                    : 'z-10 rotate-[7deg] hover:rotate-[3deg] hover:scale-[0.98]'
                }`}
              >
                <div className="w-full h-full rounded-[15px] sm:rounded-[22px] overflow-hidden bg-white">
                  <img
                    src="/screenshots/screen-dashboard.png"
                    alt="شاشة لوحة التحكم الرئيسية في تطبيق ابوطلال كارد"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </button>

              {/* Phone 2 (Center Front): Login / بيانات الدخول */}
              <button
                type="button"
                onClick={() => setFocusedPhone('login')}
                aria-label="معاينة شاشة بيانات الدخول"
                className={`relative w-[144px] sm:w-[214px] aspect-[9/19.5] rounded-[22px] sm:rounded-[32px] bg-[#0B1426] p-1.5 sm:p-2.5 phone-shadow transition-all duration-300 cursor-pointer ${
                  focusedPhone === 'login'
                    ? 'z-30 scale-105'
                    : 'z-20 scale-95 opacity-95 hover:scale-100'
                }`}
              >
                <div className="w-full h-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-white">
                  <img
                    src="/screenshots/screen-login.png"
                    alt="شاشة بيانات الدخول في تطبيق ابوطلال كارد"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </button>

              {/* Phone 3 (Left-Back): Saved Routers / الراوترات المسجلة */}
              <button
                type="button"
                onClick={() => setFocusedPhone('routers')}
                aria-label="معاينة شاشة الراوترات المسجلة"
                className={`absolute left-0 sm:left-4 top-5 sm:top-6 w-[124px] sm:w-[190px] aspect-[9/19.5] rounded-[20px] sm:rounded-[28px] bg-[#0B1426] p-1 sm:p-2 phone-shadow transition-all duration-300 cursor-pointer ${
                  focusedPhone === 'routers'
                    ? 'z-40 scale-105 rotate-0 -translate-y-2'
                    : 'z-10 -rotate-[7deg] hover:-rotate-[3deg] hover:scale-[0.98]'
                }`}
              >
                <div className="w-full h-full rounded-[15px] sm:rounded-[22px] overflow-hidden bg-white">
                  <img
                    src="/screenshots/screen-routers.png"
                    alt="شاشة الراوترات المسجلة في تطبيق ابوطلال كارد"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Red & White Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none leading-none">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="w-full h-12 sm:h-20 lg:h-24">
          <path
            d="M0,38 C320,108 650,78 1060,28 C1240,6 1360,22 1440,36 L1440,110 L0,110 Z"
            fill="#D91E2A"
          />
          <path
            d="M0,58 C360,115 720,86 1120,40 C1280,22 1380,38 1440,52 L1440,110 L0,110 Z"
            className="fill-[#F4F7FC] dark:fill-[#060D1C] transition-colors duration-200"
          />
        </svg>
      </div>
    </section>
  );
};
