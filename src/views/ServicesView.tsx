import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Server,
  Smartphone,
  Bot,
  Wrench,
  Database,
} from 'lucide-react';
import { fadeIn } from '../variants';
import { PageId } from '../components/Nav';

interface ServicesViewProps {
  onNavigate: (page: PageId) => void;
}

const serviceData = [
  {
    Icon: Code2,
    title: 'React & Next.js',
    description:
      'Building or fixing React and Next.js applications with clean state management and responsive layouts.',
  },
  {
    Icon: Server,
    title: 'Node & Express APIs',
    description:
      'Backend APIs with Node and Express: authentication, sessions, token refresh, and integrations.',
  },
  {
    Icon: Smartphone,
    title: 'Android & Native',
    description:
      'Android app development with Kotlin, Gradle, Android Studio, and native integration via NDK.',
  },
  {
    Icon: Bot,
    title: 'AI & LLM Features',
    description:
      'Adding practical AI features (chatbots, voice/text assistants, LLM integrations) to existing apps.',
  },
  {
    Icon: Wrench,
    title: 'Debugging & Audits',
    description:
      'Debugging tricky issues, performance cleanups, and line-by-line code reviews.',
  },
  {
    Icon: Database,
    title: 'Database Tuning',
    description:
      'Database integration, queries, indexing, and optimization across MongoDB, SQL, Redis, and Rust.',
  },
];

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(serviceData.length / itemsPerPage);

  const visibleServices = serviceData.slice(
    pageIndex * itemsPerPage,
    pageIndex * itemsPerPage + itemsPerPage
  );

  const handlePrev = () => {
    setPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full min-h-[calc(100vh-90px)] py-12 flex items-center px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      <div className="container mx-auto max-w-[1200px]">
        <div className="flex flex-col xl:flex-row gap-x-8 gap-y-10 items-center">
          {/* Left Column */}
          <div className="text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn('up', 0.2)}
              initial="hidden"
              animate="show"
              className="h2 xl:mt-8 text-white"
            >
              My services <span className="text-[#F13024]">.</span>
            </motion.h2>

            <motion.p
              variants={fadeIn('up', 0.4)}
              initial="hidden"
              animate="show"
              className="mb-6 max-w-[400px] mx-auto lg:mx-0 text-white/60 font-light text-[15px] leading-[1.8]"
            >
              If you&apos;re working on something and want a second pair of hands, this is where I&apos;m most useful. I take on freelance projects and reply fast if it&apos;s a good fit.
            </motion.p>

            {/* Slider Controls */}
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              animate="show"
              className="flex items-center justify-center lg:justify-start gap-3"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous services slide"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F13024] flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next services slide"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F13024] flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Exact ServiceSlider.tsx borderless translucent cards */}
          <motion.div
            variants={fadeIn('down', 0.6)}
            initial="hidden"
            animate="show"
            className="w-full xl:max-w-[65%]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={pageIndex}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
              >
                {visibleServices.map((item) => {
                  const IconComponent = item.Icon;
                  return (
                    <div
                      key={item.title}
                      onClick={() => onNavigate('contact')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ')
                          onNavigate('contact');
                      }}
                      className="bg-[rgba(65,47,123,0.22)] h-max min-h-[275px] rounded-2xl px-6 py-8 flex sm:flex-col justify-between gap-x-6 sm:gap-x-0 group cursor-pointer hover:bg-[rgba(89,65,169,0.28)] border border-white/[0.06] transition-all duration-300"
                    >
                      <div>
                        <div className="text-4xl text-[#F13024] mb-4">
                          <IconComponent className="w-9 h-9 stroke-[1.5]" />
                        </div>

                        <div className="mb-8">
                          <div className="mb-2 text-lg font-medium text-white">
                            {item.title}
                          </div>
                          <p className="max-w-[350px] leading-normal text-white/60 font-light text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="text-3xl">
                        <ArrowUpRight className="w-6 h-6 text-white group-hover:rotate-45 group-hover:text-[#F13024] transition-all duration-300" />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2.5 mt-8">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIndex(idx)}
                  aria-label={`Go to services slide ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    pageIndex === idx
                      ? 'bg-[#F13024]'
                      : 'bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
