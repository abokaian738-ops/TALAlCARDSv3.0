import React, { useEffect, useState } from 'react';
import {
  Cpu,
  Gauge,
  Headphones,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Router,
  Server,
  Settings,
  Star,
  ThumbsUp,
  Users,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badgeColor: 'blue' | 'gauge' | 'gold';
  icon: React.ComponentType<{ className?: string }>;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'userman',
    title: 'إدارة اليوزر منجر',
    description: 'إنشاء وتعديل وحذف المشتركين والباقات وطباعة الكروت بمرونة كاملة وبضغطة زر.',
    badgeColor: 'blue',
    icon: Users,
  },
  {
    id: 'hotspot',
    title: 'إدارة الهوتسبوت',
    description: 'التحكم الكامل في بروفايلات الهوتسبوت، تحديد السرعات، وفصل أو تفعيل المستخدمين فوراً.',
    badgeColor: 'blue',
    icon: Wifi,
  },
  {
    id: 'active-users',
    title: 'مراقبة المستخدمين النشطين',
    description: 'متابعة لحظية لعدد المتصلين حالياً، استهلاك البيانات، وعناوين IP و MAC لكل جهاز.',
    badgeColor: 'blue',
    icon: Users,
  },
  {
    id: 'router-details',
    title: 'عرض تفاصيل الراوتر',
    description: 'قراءة شاملة لموديل الراوتر، إصدار RouterOS، زمن التشغيل المتواصل، ودرجة الحرارة.',
    badgeColor: 'blue',
    icon: Router,
  },
  {
    id: 'ports',
    title: 'إدارة المنافذ والأجهزة',
    description: 'فحص حالة جميع منافذ الإيثرنت (Port 1 - Port 8) ومراقبة حركة الترافيك لكل منفذ.',
    badgeColor: 'blue',
    icon: Server,
  },
  {
    id: 'live-stats',
    title: 'معلومات حية (CPU - RAM)',
    description: 'رسوم بيانية مباشرة لاستهلاك المعالج والذاكرة العشوائية وحجم الترافيك بالثانية.',
    badgeColor: 'gauge',
    icon: Gauge,
  },
  {
    id: 'modern-ui',
    title: 'تصميم عصري وسهل الاستخدام',
    description: 'واجهة ماتريال حديثة تدعم الوضع الليلي والفاتح ومصممة لسرعة الوصول لأي أداة.',
    badgeColor: 'gold',
    icon: ThumbsUp,
  },
  {
    id: 'support',
    title: 'دعم فني مستمر',
    description: 'تحديثات دورية مجانية ودعم فني مباشر لحل أي استفسار تقني عبر واتساب وتيليجرام.',
    badgeColor: 'blue',
    icon: Headphones,
  },
];

const TOTAL_DURATION_SEC = 165; // 2:45

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const FeaturesAndVideoSection: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [quality, setQuality] = useState<'1080p' | '720p'>('1080p');
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= TOTAL_DURATION_SEC) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const progressPct = (currentTime / TOTAL_DURATION_SEC) * 100;

  const activeChapter =
    currentTime < 40
      ? { title: 'الخطوة 1: ربط راوترات MikroTik تلقائياً', metric: 'RouterOS v6 & v7' }
      : currentTime < 85
      ? { title: 'الخطوة 2: إدارة اليوزر منجر وتوليد الكروت', metric: '124 مستخدم نشط' }
      : currentTime < 125
      ? { title: 'الخطوة 3: مراقبة الأداء الحي CPU & RAM', metric: '85 Mbps سرعة الشبكة' }
      : { title: 'الخطوة 4: إدارة المنافذ والأجهزة المتصلة', metric: 'استقرار كامل 99.9%' };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
  };

  const renderVideoBox = (expandedModal: boolean) => (
    <div
      className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-[#041845] shadow-xl border border-slate-200/80 dark:border-slate-700/80 select-none ${
        expandedModal ? 'max-w-5xl mx-auto' : ''
      }`}
    >
      {/* Rich Tech Backdrop Scene */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#02143A] via-[#073382] to-[#021C52]">
        {/* Digital Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(96,165,250,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.35) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Glowing Wireframe Globe on Left */}
        <svg
          viewBox="0 0 240 240"
          className="absolute -left-6 bottom-6 w-52 sm:w-64 h-52 sm:h-64 opacity-45 text-sky-300"
          fill="none"
        >
          <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <ellipse cx="120" cy="120" rx="50" ry="95" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="120" cy="120" rx="95" ry="42" stroke="currentColor" strokeWidth="1.2" />
          <line x1="25" y1="120" x2="215" y2="120" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="25" x2="120" y2="215" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="80" cy="85" r="4" fill="#38BDF8" />
          <circle cx="155" cy="95" r="4" fill="#38BDF8" />
          <circle cx="130" cy="155" r="4" fill="#38BDF8" />
        </svg>

        {/* MikroTik Routers & Switches Hardware Illustration Along Bottom */}
        <svg
          viewBox="0 0 600 130"
          className="absolute bottom-8 left-0 right-0 w-full h-24 sm:h-28 opacity-90"
          fill="none"
        >
          {/* Left Router with Antennas */}
          <rect x="35" y="45" width="130" height="36" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="52" y="12" width="6" height="35" rx="3" fill="#334155" />
          <rect x="97" y="8" width="6" height="39" rx="3" fill="#334155" />
          <rect x="142" y="14" width="6" height="33" rx="3" fill="#334155" />
          <circle cx="54" cy="63" r="3" fill="#22C55E" />
          <circle cx="68" cy="63" r="3" fill="#38BDF8" />
          <circle cx="82" cy="63" r="3" fill="#38BDF8" />
          <rect x="100" y="57" width="48" height="12" rx="2" fill="#0F172A" />

          {/* Center Rack Switch */}
          <rect x="180" y="52" width="230" height="44" rx="5" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((p) => (
            <g key={p}>
              <rect x={196 + p * 22} y="64" width="14" height="12" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
              <circle cx={203 + p * 22} cy="83" r="2" fill={p % 2 === 0 ? '#22C55E' : '#F59E0B'} />
            </g>
          ))}

          {/* Right Router */}
          <rect x="425" y="48" width="140" height="40" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="442" y="16" width="6" height="34" rx="3" fill="#334155" />
          <rect x="538" y="16" width="6" height="34" rx="3" fill="#334155" />
          <circle cx="445" cy="68" r="3" fill="#22C55E" />
          <circle cx="460" cy="68" r="3" fill="#22C55E" />
          <rect x="480" y="62" width="65" height="12" rx="2" fill="#0F172A" />
        </svg>

        {/* Top White Curved Header Shape with Logo (matching thumbnail) */}
        <div className="relative z-10 flex justify-center">
          <div className="bg-white/95 px-4 py-1.5 sm:px-8 sm:pt-2.5 sm:pb-3 rounded-b-2xl sm:rounded-b-3xl shadow-md">
            <BrandLogo className="scale-75 sm:scale-100 origin-center" />
          </div>
        </div>

        {/* Active Playback Animated Walkthrough Overlay */}
        {(isPlaying || currentTime > 0) && (
          <div className="absolute inset-x-3 sm:inset-x-4 top-14 sm:top-20 bottom-11 sm:bottom-14 z-20 flex items-center justify-center pointer-events-none">
            <div className="bg-[#03153A]/90 backdrop-blur-md border border-sky-400/35 rounded-xl px-3 py-2 sm:px-5 sm:py-3.5 text-center shadow-2xl max-w-md w-full">
              <div className="text-[10px] sm:text-[11px] font-bold text-sky-300 mb-0.5 sm:mb-1">
                شرح تفاعلي مباشر · {activeChapter.metric}
              </div>
              <div className="text-xs sm:text-base font-extrabold text-white">{activeChapter.title}</div>
              <div className="mt-1 sm:mt-2 flex items-center justify-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                <span className="text-[11px] sm:text-xs text-blue-100 tabular-nums">
                  {formatTime(currentTime)} / {formatTime(TOTAL_DURATION_SEC)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Center Play/Pause Button */}
        {!isPlaying && (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label="تشغيل شرح التطبيق"
            className="absolute inset-0 z-20 flex items-center justify-center pt-5 sm:pt-4 group cursor-pointer focus-visible:outline-none"
          >
            <span className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-white/25 backdrop-blur-md border-2 border-white/60 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#D91E2A]/90 group-hover:border-white transition-all duration-200">
              <Play className="w-5 h-5 sm:w-8 sm:h-8 text-white fill-white mr-0.5 sm:mr-1" />
            </span>
          </button>
        )}
      </div>

      {/* Bottom Video Control Bar */}
      <div
        dir="ltr"
        className="absolute bottom-0 inset-x-0 z-30 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-2.5 sm:px-4 pt-2 sm:pt-4 pb-1.5 sm:pb-2.5 flex items-center gap-2 sm:gap-3 text-white"
      >
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
          className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
        </button>

        <span className="text-[11px] sm:text-xs font-bold tabular-nums whitespace-nowrap text-slate-200">
          {formatTime(currentTime)} / {formatTime(TOTAL_DURATION_SEC)}
        </span>

        {/* Red Scrubber Bar */}
        <div className="relative flex-1 flex items-center">
          <input
            type="range"
            min={0}
            max={TOTAL_DURATION_SEC}
            value={currentTime}
            onChange={handleSeek}
            aria-label="شريط تقدم الفيديو"
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white/30 accent-[#E11D2E]"
            style={{
              background: `linear-gradient(to right, #E11D2E ${progressPct}%, rgba(255,255,255,0.3) ${progressPct}%)`,
            }}
          />
        </div>

        {/* Volume */}
        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
          className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Settings / Quality */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowQualityMenu((q) => !q)}
            aria-label="إعدادات الجودة"
            className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
          {showQualityMenu && (
            <div className="absolute bottom-8 right-0 bg-slate-900 border border-slate-700 rounded-lg p-1.5 shadow-xl text-xs w-24">
              {(['1080p', '720p'] as const).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setQuality(q);
                    setShowQualityMenu(false);
                  }}
                  className={`w-full text-left px-2 py-1 rounded hover:bg-slate-800 cursor-pointer ${
                    quality === q ? 'text-sky-400 font-bold' : 'text-slate-200'
                  }`}
                >
                  {q} HD
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Fullscreen Toggle */}
        <button
          type="button"
          onClick={() => setIsExpanded((e) => !e)}
          aria-label={expandedModal ? 'تصغير الفيديو' : 'ملء الشاشة'}
          className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        >
          {expandedModal ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <section id="features" className="relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1300px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-start">
        {/* Right Column (in RTL): App Features Grid (6 cols) */}
        <div className="lg:col-span-6 order-1">
          {/* Blue Ribbon Header */}
          <div className="flex justify-center mb-4">
            <div className="ribbon-banner-blue inline-flex items-center gap-2 px-10 py-2 rounded-t-2xl rounded-b-lg text-white font-extrabold text-lg sm:text-xl shadow-md">
              <Star className="w-5 h-5 text-[#FFD100] fill-[#FFD100]" />
              <span>مميزات التطبيق</span>
            </div>
          </div>

          {/* 4x2 Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            {FEATURES.map((feat) => {
              const IconComp = feat.icon;
              const isSelected = selectedFeature?.id === feat.id;

              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() =>
                    setSelectedFeature((prev) => (prev?.id === feat.id ? null : feat))
                  }
                  className={`group bg-white dark:bg-[#0E182E] rounded-2xl p-3.5 sm:p-4 text-center flex flex-col items-center justify-center gap-2.5 min-h-[124px] material-card-elevation border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0047AB] ${
                    isSelected
                      ? 'border-[#0052CC] dark:border-sky-400 ring-2 ring-[#0052CC]/20 -translate-y-0.5'
                      : 'border-slate-100 dark:border-slate-800 hover:-translate-y-0.5 hover:border-blue-200 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                      feat.badgeColor === 'gold'
                        ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-500'
                        : feat.badgeColor === 'gauge'
                        ? 'bg-sky-50 dark:bg-sky-500/15 text-[#0052CC] dark:text-sky-400'
                        : 'bg-blue-50 dark:bg-blue-500/15 text-[#0047AB] dark:text-sky-400'
                    }`}
                  >
                    <IconComp className="w-7 h-7 stroke-[2.1]" />
                  </div>
                  <span className="text-xs sm:text-[13px] font-extrabold text-slate-800 dark:text-slate-100 leading-snug">
                    {feat.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Feature Detail Drawer */}
          {selectedFeature && (
            <div className="mt-3.5 bg-white dark:bg-[#0E182E] border border-blue-200 dark:border-slate-700 rounded-xl px-4 py-3 flex items-center justify-between gap-3 material-card-elevation">
              <div className="text-right">
                <div className="text-sm font-extrabold text-[#003B95] dark:text-sky-400">
                  {selectedFeature.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {selectedFeature.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                aria-label="إغلاق التفاصيل"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Left Column (in RTL): Video Walkthrough Card (6 cols) */}
        <div className="lg:col-span-6 order-2">
          {/* Red Ribbon Header */}
          <div className="flex justify-center -mb-3 relative z-30">
            <div className="ribbon-banner-red px-8 py-1.5 rounded-full text-white font-extrabold text-base sm:text-lg shadow-lg border border-red-300/30">
              مشاهدة شرح التطبيق
            </div>
          </div>

          {renderVideoBox(false)}
        </div>
      </div>

      {/* Expanded Fullscreen Video Modal */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsExpanded(false)}
        >
          <div className="w-full max-w-5xl relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="إغلاق العرض المكبر"
              className="mb-3 mr-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>إغلاق</span>
            </button>
            {renderVideoBox(true)}
          </div>
        </div>
      )}
    </section>
  );
};
