import { useEffect, useState } from 'react';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesAndVideoSection } from './components/FeaturesAndVideoSection';
import { ScreenshotsCarousel } from './components/ScreenshotsCarousel';
import { WhyChooseAndStatsSection } from './components/WhyChooseAndStatsSection';
import { PricingPage } from './components/PricingPage';
import { Footer } from './components/Footer';
import { Modals, type ActiveModalType } from './components/Modals';

export default function App() {
  // Light mode is the default as requested
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('abotalal-theme') === 'dark';
  });

  const [currentView, setCurrentView] = useState<'home' | 'pricing'>('home');
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [modal, setModal] = useState<ActiveModalType>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('abotalal-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('abotalal-theme', 'light');
    }
  }, [isDark]);

  const scrollToSection = (sectionId: string) => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  const handleNavigate = (section: NavSectionId) => {
    setActiveSection(section);

    if (section === 'pricing') {
      setCurrentView('pricing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (section === 'support') {
      setModal({ type: 'support' });
      return;
    }

    if (section === 'contact') {
      if (currentView !== 'home') {
        setCurrentView('home');
      }
      setModal({ type: 'contact' });
      return;
    }

    if (currentView !== 'home') {
      setCurrentView('home');
      window.setTimeout(() => scrollToSection(section), 60);
      return;
    }

    scrollToSection(section);
  };

  const handleBackHome = () => {
    setCurrentView('home');
    setActiveSection('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] dark:bg-[#060D1C] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenDownload={() => setModal({ type: 'download' })}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {currentView === 'pricing' ? (
          <PricingPage
            onBackHome={handleBackHome}
            onOpenDownload={() => setModal({ type: 'download' })}
          />
        ) : (
          <>
            <HeroSection
              onOpenDownload={() => setModal({ type: 'download' })}
              onOpenQr={() => setModal({ type: 'qr' })}
              onNavigateFeatures={() => handleNavigate('features')}
            />

            <FeaturesAndVideoSection />

            <ScreenshotsCarousel
              onSelectScreen={(screen) =>
                setModal({ type: 'screenshot', screen })
              }
            />

            <WhyChooseAndStatsSection
              onOpenDownload={() => setModal({ type: 'download' })}
            />
          </>
        )}
      </main>

      <Footer onOpenContact={() => setModal({ type: 'contact' })} />

      <Modals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenDownload={() => setModal({ type: 'download' })}
      />
    </div>
  );
}
