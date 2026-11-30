import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { fadeIn } from '../variants';
import { PageId } from '../components/Nav';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
}

const typingLines = [
  'Building software that solves real problems',
  'Engineering databases with Rust',
  'Understanding the tech behind the tools',
];

// Generate a mathematically closed 24-point starburst polygon path
function createClosedStarburstPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  spikes: number
): string {
  const pts: string[] = [];
  const totalVertices = spikes * 2;
  for (let i = 0; i < totalVertices; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    pts.push(`${x},${y}`);
  }
  return pts.join(' ');
}

const STARBURST_POINTS = createClosedStarburstPoints(100, 100, 94, 82, 24);

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullLine = typingLines[lineIndex];
    const speed = isDeleting ? 28 : 52;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentFullLine.length) {
        setDisplayedText(currentFullLine.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentFullLine.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentFullLine.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setLineIndex((prev) => (prev + 1) % typingLines.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, lineIndex]);

  return (
    <div className="w-full min-h-[calc(100vh-90px)] flex items-center py-8 xl:py-12 px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      {/* Full-width container with Hero Text on Left & MY PROJECTS button side-by-side */}
      <div className="container mx-auto max-w-[1200px] h-full flex flex-col justify-center">
        <div className="w-full flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-16">
          {/* Left Div: Hero Typography */}
          <div className="w-full xl:max-w-[740px] flex flex-col justify-center text-center xl:text-left">
            {/* Live Typing Tagline from README */}
            <motion.div
              variants={fadeIn('down', 0.15)}
              initial="hidden"
              animate="show"
              className="h-6 mb-3 flex items-center justify-center xl:justify-start font-mono text-xs sm:text-sm text-[#F13024]"
            >
              <span>{displayedText}</span>
              <span className="inline-block w-[2px] h-4 bg-[#F13024] ml-1 animate-pulse" />
            </motion.div>

            {/* Full-width impactful Hero Title */}
            <motion.h1
              variants={fadeIn('down', 0.2)}
              initial="hidden"
              animate="show"
              className="text-[36px] sm:text-[52px] xl:text-[62px] font-semibold leading-[1.15] tracking-tight text-white mb-6"
            >
              Transforming Ideas <br /> Into{' '}
              <span className="text-[#F13024]">Real Systems.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeIn('down', 0.3)}
              initial="hidden"
              animate="show"
              className="max-w-2xl mx-auto xl:mx-0 text-white/70 font-light text-[15px] sm:text-[17px] leading-[1.85]"
            >
              Hey, I&apos;m <strong className="text-white font-medium">Taukir Khan</strong> — BCA Graduate from India. By day I ship full-stack apps with{' '}
              <span className="text-white/95 font-normal">
                React, Next.js, Node, and MongoDB
              </span>
              . By night I build{' '}
              <a
                href="https://github.com/codertaukir/MITRDB"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F13024] hover:underline font-medium"
              >
                MITRDB
              </a>
              , a transactional database engine in Rust with B+Tree storage, MVCC snapshots, and ARIES crash recovery.
            </motion.p>
          </div>

          {/* Right Div (Barabar mein): Perfectly closed & evenly spaced MY PROJECTS Spinning Badge */}
          <motion.div
            variants={fadeIn('left', 0.38)}
            initial="hidden"
            animate="show"
            className="flex-1 flex justify-center xl:justify-center items-center shrink-0"
          >
            <button
              type="button"
              onClick={() => onNavigate('work')}
              aria-label="Explore My Projects"
              className="relative w-[205px] h-[205px] xl:w-[235px] xl:h-[235px] flex justify-center items-center group cursor-pointer focus-visible:outline-none"
            >
              {/* Soft radial glow behind the Projects badge */}
              <div
                className="absolute inset-4 rounded-full blur-2xl opacity-35 group-hover:opacity-65 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(241,48,36,0.35) 0%, rgba(75,55,146,0.4) 60%, transparent 80%)',
                }}
              />

              {/* Perfectly closed 24-spike starburst outer ring */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              >
                <polygon
                  points={STARBURST_POINTS}
                  fill="rgba(65, 47, 123, 0.14)"
                  stroke="rgba(255, 255, 255, 0.26)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="72"
                  fill="none"
                  stroke="rgba(241, 48, 36, 0.25)"
                  strokeWidth="1"
                />
              </svg>

              {/* Evenly distributed 360-degree circular spinning text (no gap) */}
              <svg
                viewBox="0 0 160 160"
                className="w-[156px] h-[156px] xl:w-[178px] xl:h-[178px] animate-spin-slow"
              >
                <defs>
                  <path
                    id="projectsCirclePath"
                    d="M 80, 80 m -56, 0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                  />
                </defs>
                <text
                  textLength="342"
                  lengthAdjust="spacing"
                  className="fill-white text-[11.5px] font-bold uppercase tracking-[3.5px]"
                >
                  <textPath href="#projectsCirclePath" startOffset="0%">
                    • MY PROJECTS • MY PROJECTS •
                  </textPath>
                </text>
              </svg>

              <ArrowRight className="absolute w-9 h-9 xl:w-10 xl:h-10 text-white group-hover:translate-x-2 group-hover:text-[#F13024] transition-all duration-300" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
