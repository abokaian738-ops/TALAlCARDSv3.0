import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export type ScreenId = 'login' | 'routers' | 'dashboard' | 'cards' | 'hotspot';

export interface ScreenshotItem {
  id: ScreenId;
  title: string;
  imageSrc: string;
}

export const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'login',
    title: 'بيانات الدخول والاتصال',
    imageSrc: '/screenshots/screen-login.png',
  },
  {
    id: 'routers',
    title: 'الراوترات المسجلة',
    imageSrc: '/screenshots/screen-routers.png',
  },
  {
    id: 'dashboard',
    title: 'لوحة التحكم الرئيسية',
    imageSrc: '/screenshots/screen-dashboard.png',
  },
  {
    id: 'cards',
    title: 'إدارة الكروت والمستخدمين',
    imageSrc: '/screenshots/screen-cards.png',
  },
  {
    id: 'hotspot',
    title: 'نظام الهوتسبوت',
    imageSrc: '/screenshots/screen-hotspot.png',
  },
];

interface ScreenshotsCarouselProps {
  onSelectScreen: (screen: ScreenshotItem) => void;
}

export const ScreenshotsCarousel: React.FC<ScreenshotsCarouselProps> = ({
  onSelectScreen,
}) => {
  const [activeIndex, setActiveIndex] = useState(2);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? APP_SCREENSHOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === APP_SCREENSHOTS.length - 1 ? 0 : prev + 1));
  };

  const activeItem = APP_SCREENSHOTS[activeIndex];

  return (
    <section id="screenshots" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1300px] mx-auto">
      {/* Blue Header Ribbon */}
      <div className="flex justify-center -mb-4 relative z-20">
        <div className="ribbon-banner-blue inline-flex items-center gap-2.5 px-8 sm:px-10 py-2 rounded-full text-white font-extrabold text-base sm:text-xl shadow-lg border border-blue-300/30">
          <ImageIcon className="w-5 h-5 text-blue-100" />
          <span>لقطات من التطبيق</span>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative bg-[#EBF1FA] dark:bg-[#0B162C] rounded-[24px] sm:rounded-[28px] pt-9 pb-7 px-3 sm:px-8 lg:px-12 border border-slate-200/80 dark:border-slate-800 material-card-elevation">
        {/* Desktop Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="الشاشة السابقة"
          className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-gradient-to-b from-[#0058D6] to-[#003A96] text-white shadow-lg items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="الشاشة التالية"
          className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-gradient-to-b from-[#0058D6] to-[#003A96] text-white shadow-lg items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Desktop 5-Screen Showcase */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-4 xl:gap-5 items-center justify-items-center">
          {APP_SCREENSHOTS.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectScreen(screen);
                }}
                aria-label={`تكبير شاشة ${screen.title}`}
                className={`w-full max-w-[205px] aspect-[9/20] rounded-[26px] bg-[#0B1426] p-1.5 shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] ${
                  isActive
                    ? 'ring-3 ring-[#0058D6] dark:ring-sky-400 scale-[1.03]'
                    : 'opacity-95 hover:opacity-100 hover:-translate-y-1'
                }`}
              >
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-white">
                  <img
                    src={screen.imageSrc}
                    alt={screen.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet Clean Single-Card Carousel (No overlapping arrows or giant vertical stack) */}
        <div className="lg:hidden flex flex-col items-center">
          <div className="w-full flex items-center justify-center gap-2 sm:gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="الشاشة السابقة"
              className="w-10 h-10 rounded-full bg-gradient-to-b from-[#0058D6] to-[#003A96] text-white shadow-md flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectScreen(activeItem)}
              aria-label={`تكبير شاشة ${activeItem.title}`}
              className="w-[215px] sm:w-[245px] aspect-[9/20] rounded-[26px] bg-[#0B1426] p-1.5 shadow-2xl ring-2 ring-[#0058D6] dark:ring-sky-400 cursor-pointer"
            >
              <div className="w-full h-full rounded-[20px] overflow-hidden bg-white">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="الشاشة التالية"
              className="w-10 h-10 rounded-full bg-gradient-to-b from-[#0058D6] to-[#003A96] text-white shadow-md flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Screen Title & Dots */}
          <div className="mt-4 text-center">
            <div className="text-sm font-extrabold text-[#003B95] dark:text-sky-300">
              {activeItem.title}
            </div>
            <div className="flex items-center justify-center gap-2 mt-2.5">
              {APP_SCREENSHOTS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`عرض ${s.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#0058D6] dark:bg-sky-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
