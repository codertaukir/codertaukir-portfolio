import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Nav, { PageId } from './components/Nav';
import Transition from './components/Transition';
import ParticlesContainer from './components/ParticlesContainer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import WorkView from './views/WorkView';
import GitHubView from './views/GitHubView';
import TestimonialsView from './views/TestimonialsView';
import ContactView from './views/ContactView';

const pageOrder: PageId[] = [
  'home',
  'about',
  'services',
  'work',
  'github',
  'testimonials',
  'contact',
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');

  const handleNavigate = (page: PageId) => {
    if (page === activePage) return;
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Support Left/Right keyboard arrow navigation between portfolio pages
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const currentIdx = pageOrder.indexOf(activePage);
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const nextIdx = (currentIdx + 1) % pageOrder.length;
        setActivePage(pageOrder[nextIdx]);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const prevIdx = (currentIdx - 1 + pageOrder.length) % pageOrder.length;
        setActivePage(pageOrder[prevIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage]);

  return (
    <div className="min-h-screen w-full bg-[#131424] text-white relative overflow-x-hidden flex flex-col justify-between">
      {/* Original awersome-portfolio.netlify.app Deep Indigo/Red-Orange/Purple Ambient Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(241, 48, 36, 0.14), rgba(75, 55, 146, 0.22) 28%, transparent 55%), radial-gradient(circle at 95% 92%, rgba(232, 56, 204, 0.14), rgba(59, 45, 113, 0.28) 32%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Decorative Bottom-Right Vector Rings */}
      <div
        className="pointer-events-none fixed -right-20 -bottom-20 w-[340px] h-[340px] opacity-25 mix-blend-color-dodge z-0 hidden xl:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <circle
            cx="150"
            cy="150"
            r="130"
            fill="none"
            stroke="#4b3792"
            strokeWidth="24"
            opacity="0.5"
          />
          <circle
            cx="150"
            cy="150"
            r="92"
            fill="none"
            stroke="#e838cc"
            strokeWidth="12"
            opacity="0.4"
          />
          <circle
            cx="150"
            cy="150"
            r="58"
            fill="none"
            stroke="#F13024"
            strokeWidth="6"
            opacity="0.45"
          />
        </svg>
      </div>

      {/* Interactive Warm Gold Constellation Particles Background */}
      <ParticlesContainer />

      {/* Top Navigation Bar with codertaukir. and social icons */}
      <Header onNavigate={handleNavigate} />

      {/* Floating Right Pill Dock Icon Bar */}
      <Nav activePage={activePage} onNavigate={handleNavigate} />

      {/* Animated Page Router with 3-Layer Purple Slide-Wipe Transition */}
      <AnimatePresence mode="wait">
        <motion.main key={activePage} className="flex-1 w-full relative z-10">
          <Transition />
          {activePage === 'home' && <HomeView onNavigate={handleNavigate} />}
          {activePage === 'about' && <AboutView />}
          {activePage === 'services' && (
            <ServicesView onNavigate={handleNavigate} />
          )}
          {activePage === 'work' && <WorkView onNavigate={handleNavigate} />}
          {activePage === 'github' && <GitHubView />}
          {activePage === 'testimonials' && <TestimonialsView />}
          {activePage === 'contact' && <ContactView />}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
