import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'light' | 'compact';
  className?: string;
}

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-white p-0.5 shadow-md ring-1 ring-slate-200/80 dark:ring-slate-700/80 flex items-center justify-center ${className}`}
      >
        <img
          src="/app-logo.png"
          alt="شعار ابوطلال كارد"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover rounded-[13px] select-none"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoBlueGrad" x1="15" y1="85" x2="80" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#002D7A" />
          <stop offset="55%" stopColor="#0052CC" />
          <stop offset="100%" stopColor="#1D7AFC" />
        </linearGradient>
        <linearGradient id="logoRedGrad" x1="12" y1="78" x2="92" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A60C1E" />
          <stop offset="50%" stopColor="#E11D2E" />
          <stop offset="100%" stopColor="#FF3B3F" />
        </linearGradient>
      </defs>
      <path
        d="M17 82C26 56 38 28 50 11C53 7 58 7 60 12C68 33 74 51 80 68L68 68C63 54 58 40 53 26C44 43 36 62 29 82H17Z"
        fill="url(#logoBlueGrad)"
      />
      <path
        d="M10 73C29 59 54 54 90 66C77 69 65 71 54 71C61 75 70 80 78 85C60 83 45 77 35 72C26 73 17 75 10 73Z"
        fill="url(#logoRedGrad)"
      />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'default', className = '' }) => {
  if (variant === 'light') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <BrandLogoMark className="w-16 h-16 drop-shadow-lg" />
        <span className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">ابوطلال</span>
        <span className="text-xs font-extrabold tracking-wider text-blue-100 uppercase">TALAL CARDS</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <BrandLogoMark className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="text-lg sm:text-[22px] font-black tracking-tight text-[#003B95] dark:text-white whitespace-nowrap">
          ابوطلال كارد
        </span>
        <span className="text-[10px] sm:text-xs font-extrabold tracking-wider mt-0.5 whitespace-nowrap" dir="ltr">
          <span className="text-[#D91E2A] dark:text-rose-400">ABOTALAL </span>
          <span className="text-[#003B95] dark:text-sky-400">CARDS</span>
        </span>
      </div>
    </div>
  );
};
