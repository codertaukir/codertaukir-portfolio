import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { fadeIn } from '../variants';
import { PageId } from '../components/Nav';

interface WorkViewProps {
  onNavigate?: (page: PageId) => void;
}

interface RepoProject {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  repoUrl: string;
  secondaryRepoUrl?: { label: string; url: string };
  liveUrl?: string;
}

const githubRepos: RepoProject[] = [
  {
    id: 'mitrdb',
    name: 'MITRDB',
    tagline: 'Transactional Database Engine in Rust',
    stack: ['Rust 2024', 'B+Tree', 'MVCC', 'ARIES WAL'],
    repoUrl: 'https://github.com/codertaukir/MITRDB',
    secondaryRepoUrl: {
      label: 'CI Workflow',
      url: 'https://github.com/codertaukir/MITRDB/actions/workflows/ci.yml',
    },
  },
  {
    id: 'ai-english-coach',
    name: 'AI English Coach',
    tagline: 'Voice & Conversational AI Learning App',
    stack: ['React', 'Node.js', 'Voice AI', 'Vercel'],
    repoUrl: 'https://github.com/codertaukir/ai-english-coach',
    liveUrl: 'https://speeking-ai.vercel.app',
  },
  {
    id: 'e-shopy',
    name: 'E-Shopy',
    tagline: 'Modern React 19 E-Commerce Storefront',
    stack: ['React 19', 'Redux Toolkit', 'Router v7'],
    repoUrl: 'https://github.com/codertaukir/e-shopy',
    liveUrl: 'https://e-shopyy.vercel.app/',
  },
  {
    id: 'bitedash',
    name: 'BiteDash',
    tagline: 'Single-Page Food Delivery & Cart App',
    stack: ['React', 'JavaScript', 'Fluid Cart UI'],
    repoUrl: 'https://github.com/codertaukir/BiteDash',
    liveUrl: 'https://bitewithdash.vercel.app/',
  },
  {
    id: 'music-player',
    name: 'Audius Player',
    tagline: 'Live Music Streaming & Playlists App',
    stack: ['React', 'Audius API', 'Audio Stream'],
    repoUrl: 'https://github.com/codertaukir/music-player',
    liveUrl: 'https://coder-player.vercel.app/',
  },
  {
    id: 'property-rental',
    name: 'Property Rental',
    tagline: 'Real Estate Listings & Enquiry Platform',
    stack: ['React', 'Next.js', 'MongoDB', 'Tailwind'],
    repoUrl: 'https://github.com/codertaukir/property-rental',
    liveUrl: 'https://property-rentaly.vercel.app/',
  },
  {
    id: 'gaming-deals',
    name: 'Gaming Deals',
    tagline: 'Cross-Platform Game Price Comparison',
    stack: ['TypeScript', 'PC & Console', 'Marketplace'],
    repoUrl: 'https://github.com/codertaukir/gaming-deals',
  },
  {
    id: 'gemini-clone',
    name: 'Gemini Clone',
    tagline: 'Conversational AI Chat & Prompt Logs',
    stack: ['React', 'Gemini API', 'Context API'],
    repoUrl: 'https://github.com/codertaukir/gemini-clone',
  },
  {
    id: 'jpg2pdf-linux',
    name: 'JPG2PDF Linux',
    tagline: 'Portable Batch Image-to-PDF Converter',
    stack: ['Python', 'Linux Utility', 'Fedora / Kali'],
    repoUrl: 'https://github.com/codertaukir/JPG2PDF-Linux',
  },
  {
    id: 'reel-downl-fnd',
    name: 'Reel Downloader UI',
    tagline: 'Decoupled React Media Client',
    stack: ['React', 'REST Client', 'Vercel'],
    repoUrl: 'https://github.com/codertaukir/reel-downl-fnd',
    liveUrl: 'https://reel-downl-fnd.vercel.app',
  },
  {
    id: 'reel-downl-backend',
    name: 'Reel Downloader API',
    tagline: 'Node.js & Express Stream Extraction API',
    stack: ['Node.js', 'Express', 'REST API'],
    repoUrl: 'https://github.com/codertaukir/reel-downl-backend',
  },
  {
    id: 'codertaukir-readme',
    name: 'Calm Engineering',
    tagline: 'Systems & Database Engineering Profile',
    stack: ['Rust', 'Full-Stack', 'Architecture'],
    repoUrl: 'https://github.com/codertaukir/codertaukir',
  },
];

export default function WorkView({ onNavigate }: WorkViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  const slides: RepoProject[][] = [
    githubRepos.slice(0, 4),
    githubRepos.slice(4, 8),
    githubRepos.slice(8, 12),
  ];

  const currentGrid = slides[slideIndex];

  return (
    <div className="w-full min-h-[calc(100vh-90px)] py-12 flex items-center px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      <div className="container mx-auto max-w-[1200px]">
        <div className="flex flex-col xl:flex-row gap-x-8 gap-y-10 items-center">
          {/* Left Column: Title & Copy */}
          <div className="text-center flex xl:w-[30vw] flex-col lg:text-left mb-4 xl:mb-0">
            <motion.h2
              variants={fadeIn('up', 0.2)}
              initial="hidden"
              animate="show"
              className="h2 xl:mt-8 text-white"
            >
              My work <span className="text-[#F13024]">.</span>
            </motion.h2>

            <motion.p
              variants={fadeIn('up', 0.4)}
              initial="hidden"
              animate="show"
              className="mb-6 max-w-[400px] mx-auto lg:mx-0 text-white/60 font-light text-[15px] leading-[1.8]"
            >
              All 12 repositories from my GitHub (<strong className="text-white font-medium">@codertaukir</strong>) — from <strong className="text-[#F13024] font-medium">MITRDB</strong> in Rust to full-stack React, Next.js, and Node applications deployed on Vercel.
            </motion.p>

            {/* Slider Arrows + Live GitHub Stats Button */}
            <motion.div
              variants={fadeIn('up', 0.5)}
              initial="hidden"
              animate="show"
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) =>
                    prev === 0 ? slides.length - 1 : prev - 1
                  )
                }
                aria-label="Previous work slide"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F13024] flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) =>
                    prev === slides.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next work slide"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F13024] flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('github')}
                  className="inline-flex items-center gap-2 px-4 h-10 rounded-full bg-[#3fb950]/15 hover:bg-[#3fb950]/25 border border-[#3fb950]/35 text-xs font-mono text-white transition-all duration-300 cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#3fb950] animate-ping" />
                  <span>Live GitHub Stats →</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Column: Subtle, calm cards with clean hover fade (No harsh neon magenta) */}
          <motion.div
            variants={fadeIn('down', 0.6)}
            initial="hidden"
            animate="show"
            className="w-full xl:max-w-[65%]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {currentGrid.map((repo) => {
                  const primaryHref = repo.liveUrl || repo.repoUrl;
                  return (
                    <a
                      key={repo.id}
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative rounded-2xl overflow-hidden flex items-center justify-center group cursor-pointer h-[195px] sm:h-[210px] border border-white/10 hover:border-white/25 shadow-[0_10px_30px_rgba(10,8,24,0.35)] transition-all duration-300"
                      style={{
                        background:
                          'radial-gradient(125% 125% at 100% 0%, rgba(74, 34, 189, 0.28) 0%, rgba(65, 47, 123, 0.22) 55%, rgba(28, 22, 58, 0.65) 100%)',
                      }}
                    >
                      {/* Base Card Typography — dims smoothly on hover so text stays clean */}
                      <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between text-left transition-all duration-300 group-hover:opacity-15 group-hover:scale-[0.98]">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono uppercase tracking-widest text-white/55">
                            {repo.stack[0]}
                          </span>
                          {repo.liveUrl && (
                            <span className="text-[11px] font-mono text-[#F13024]">
                              LIVE ↗
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-[26px] font-bold text-white tracking-tight leading-none mb-2">
                            {repo.name}
                            <span className="text-[#F13024]">.</span>
                          </h3>
                          <p className="text-xs sm:text-sm text-white/65 font-light line-clamp-1">
                            {repo.tagline}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] font-mono text-white/45 truncate">
                          {repo.stack.join(' · ')}
                        </div>
                      </div>

                      {/* Balanced Smooth Indigo-to-Plum Hover Gradient (Neither harsh neon nor black) */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-90 backdrop-blur-[3px] transition-all duration-300 z-20"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(59, 45, 113, 0.92) 0%, rgba(92, 48, 148, 0.88) 55%, rgba(168, 45, 108, 0.82) 100%)',
                        }}
                      />

                      {/* Animated Sliding Text on Hover: LIVE PROJECT -> */}
                      <div className="absolute bottom-0 translate-y-full group-hover:-translate-y-16 group-hover:xl:-translate-y-20 transition-all duration-300 z-30 text-center">
                        <div className="flex flex-col items-center gap-y-2">
                          <div className="flex items-center gap-x-2 text-[13px] tracking-[0.2em] font-semibold text-white">
                            <div className="delay-100">
                              {repo.liveUrl ? 'LIVE' : 'VIEW'}
                            </div>
                            <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                              PROJECT
                            </div>
                            <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-200">
                              <ArrowRight className="w-5 h-5 text-white" />
                            </div>
                          </div>

                          {repo.liveUrl && (
                            <span
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                window.open(
                                  repo.repoUrl,
                                  '_blank',
                                  'noopener,noreferrer'
                                );
                              }}
                              className="text-[11px] font-mono text-white/75 hover:text-white hover:underline inline-flex items-center gap-1 mt-1"
                            >
                              <span>GitHub Code</span>
                              <ExternalLink className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2.5 mt-7">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Go to work slide ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    slideIndex === idx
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
