import React from 'react';
import { Globe, MessageCircle, Phone, Send, Youtube } from 'lucide-react';
import { DOWNLOAD_URL } from '../constants';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#031F5D] to-[#01133C] text-white border-t border-white/15 overflow-hidden"
    >
      {/* Subtle Crimson Bottom Corner Ribbon */}
      <div className="pointer-events-none absolute -bottom-10 -left-10 w-44 h-24 bg-[#D91E2A]/85 rotate-12 rounded-full blur-[1px]" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-center text-center md:text-right">
          {/* Right Column: Contact Details */}
          <div className="flex flex-col items-center md:items-start gap-2.5 md:pl-6">
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-white">
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-sky-300" />
              </span>
              <div className="flex items-center gap-2 tabular-nums" dir="ltr">
                <a
                  href="tel:778215553"
                  className="hover:text-sky-300 transition-colors"
                >
                  778215553
                </a>
                <span className="text-white/50">-</span>
                <a
                  href="tel:700897775"
                  className="hover:text-sky-300 transition-colors"
                >
                  700897775
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-blue-100">
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-sky-300" />
              </span>
              <a
                href="https://www.facebook.com/abotalal.dz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline decoration-white/30 underline-offset-4 transition-colors break-all"
                dir="ltr"
              >
                https://www.facebook.com/abotalal.dz
              </a>
            </div>
          </div>

          {/* Center Column: Developer Attribution */}
          <div className="md:border-x md:border-white/20 py-2 px-4 text-center flex flex-col items-center justify-center">
            <div className="text-xs sm:text-sm font-semibold text-blue-200">
              من تطوير وبرمجة
            </div>
            <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
              م / ابوطلال
            </div>
          </div>

          {/* Left Column: Social Icons & Slogan */}
          <div className="flex flex-col items-center md:items-end gap-2.5 md:pr-6">
            <div className="flex items-center gap-2.5">
              {/* WhatsApp */}
              <button
                type="button"
                onClick={onOpenContact}
                aria-label="تواصل عبر واتساب"
                className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
              {/* Telegram */}
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="قناة تيليجرام للتحميل"
                className="w-9 h-9 rounded-full bg-[#0088CC] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <Send className="w-4 h-4" />
              </a>
              {/* YouTube */}
              <a
                href="#features"
                aria-label="شرح التطبيق"
                className="w-9 h-9 rounded-lg bg-[#FF0000] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
              >
                <Youtube className="w-5 h-5" />
              </a>
              {/* Facebook */}
              <a
                href="https://www.facebook.com/abotalal.dz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="صفحة فيسبوك"
                className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform font-black text-lg"
              >
                f
              </a>
            </div>
            <div className="text-base sm:text-lg font-extrabold text-blue-100 tracking-wide">
              معاً .. نحو إنترنت أفضل
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
