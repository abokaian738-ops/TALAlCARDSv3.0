import React, { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DOWNLOAD_URL } from '../constants';

export type NavSectionId = 'hero' | 'features' | 'screenshots' | 'pricing' | 'support' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  onOpenDownload: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'hero', label: 'الرئيسية' },
  { id: 'features', label: 'مميزات التطبيق' },
  { id: 'screenshots', label: 'لقطات الشاشة' },
  { id: 'pricing', label: 'الأسعار' },
  { id: 'support', label: 'الدعم الفني' },
  { id: 'contact', label: 'تواصل معنا' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenDownload,
  isDark,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#091326]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-colors duration-200">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8 h-[64px] sm:h-[70px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Lockup (Right side in RTL) */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB] rounded-lg py-1 cursor-pointer shrink-0"
          aria-label="العودة إلى الرئيسية - ابوطلال كارد"
        >
          <BrandLogo />
        </button>

        {/* Zone 2: Center Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-2 xl:gap-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-[15px] font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB] ${
                  isActive
                    ? 'bg-gradient-to-l from-[#003893] to-[#0061CE] text-white shadow-md shadow-blue-900/20'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#0047AB] dark:hover:text-sky-400 hover:bg-blue-50/70 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Left side in RTL) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Light / Dark Mode Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الليلي'}
            title={isDark ? 'الوضع الفاتح' : 'الوضع الليلي'}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB]"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-[#003B95]" />}
          </button>

          {/* Primary Red Download CTA */}
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white ribbon-banner-red hover:brightness-110 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <span>تحميل التطبيق</span>
            <Download className="w-4 h-4 stroke-[2.5]" />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1528] px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-right px-4 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-l from-[#003893] to-[#0061CE] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white ribbon-banner-red"
            >
              <span>تحميل التطبيق</span>
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
