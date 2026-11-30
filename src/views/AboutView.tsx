import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { fadeIn } from '../variants';

type TabKey = 'skills' | 'roadmap' | 'credentials' | 'interests';

const skillsTiers = [
  {
    title: 'Hands-on (Real Projects)',
    groups: [
      { label: 'Full-stack', items: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'] },
      { label: 'Languages', items: ['JavaScript', 'HTML/CSS', 'SQL', 'Rust'] },
      { label: 'Backend', items: ['REST APIs', 'Auth', 'Sessions', 'Token Refresh'] },
      { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Linux (Fedora, Kali)', 'Postman', 'Vercel'] },
    ],
  },
  {
    title: 'Working Knowledge (Ongoing Work)',
    groups: [
      { label: 'Languages & DBs', items: ['TypeScript', 'DB Architecture', 'Query Execution', 'Benchmarking', 'PostgreSQL'] },
      { label: 'Android & Cloud', items: ['Kotlin', 'Gradle', 'Android Studio', 'NDK', 'AWS CLI', 'Amazon SES', 'Redis', 'Valkey'] },
    ],
  },
  {
    title: 'Exploring (Reading & Experimenting)',
    groups: [
      { label: 'Systems & AI', items: ['Rust Internals', 'Memory Safety', 'E2EE Security', 'Local LLMs', 'llama.cpp', 'Qwen', 'Distributed Systems'] },
    ],
  },
];

const mitrdbRoadmap = [
  {
    title: 'Faster inserts on MITRDB',
    stage: 'In-place leaf updates · smaller WAL records',
  },
  {
    title: 'Less per-row lock bookkeeping',
    stage: 'MVCC range-lock memory optimization',
  },
  {
    title: 'Space reclaim for dropped columns',
    stage: '4 KB slotted page & overflow compaction',
  },
  {
    title: 'Tested Crash Recovery',
    stage: 'QEMU hard power cuts & SIGKILL under concurrent writers (0 phantom rows)',
  },
];

const credentialsData = [
  {
    title: 'BCA — Bachelor of Computer Applications',
    stage: 'Chandigarh University, India · 2026',
  },
  {
    title: 'MITRDB — Transactional Database Engine in Rust',
    stage: 'v0.1.0 · Apache-2.0 · 36k–40k rows/s insert rate',
  },
  {
    title: 'Full-Stack & Systems Developer',
    stage: '11 Public GitHub Repositories · Open to Freelance',
  },
];

const interestsData = [
  {
    title: 'SaaS & Startup Products',
    stage: 'Designing and shipping real end-to-end web products',
  },
  {
    title: 'Database Performance Engineering',
    stage: 'B+Trees, MVCC concurrency, WAL durability & query execution',
  },
  {
    title: 'AI-Powered Automation & Local LLMs',
    stage: 'Conversational AI workflows, llama.cpp & Qwen experimentation',
  },
  {
    title: 'Open Source & System Architecture',
    stage: 'Clean code, Linux internals (Fedora, Kali) & distributed systems',
  },
];

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1100;
    const stepTime = 24;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

export default function AboutView() {
  const [activeTab, setActiveTab] = useState<TabKey>('skills');

  const tabs: { id: TabKey; label: string }[] = [
    { id: 'skills', label: 'skills' },
    { id: 'roadmap', label: 'MITRDB roadmap' },
    { id: 'credentials', label: 'credentials' },
    { id: 'interests', label: 'interests' },
  ];

  return (
    <div className="w-full min-h-[calc(100vh-90px)] py-10 flex items-center text-center xl:text-left px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      <div className="container mx-auto max-w-[1200px] flex flex-col items-center xl:flex-row gap-x-12 gap-y-10">
        {/* Left Column: Narrative + Animated CountUp Counters (Visible on Mobile & Desktop) */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            animate="show"
            className="h2 text-white"
          >
            Clean <span className="text-[#F13024]">code,</span> honest work &amp; real systems.
          </motion.h2>

          <motion.p
            variants={fadeIn('right', 0.35)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-8 xl:mb-10 px-2 xl:px-0 text-white/75 font-light text-[15px] leading-[1.8]"
          >
            I&apos;m not into buzzwords. By day I ship full-stack apps with React, Next.js, Node, and MongoDB. By night I build MITRDB in Rust to understand how databases store and move data without losing it.
          </motion.p>

          {/* Animated Counters Row (Visible on all screen sizes) */}
          <motion.div
            variants={fadeIn('right', 0.5)}
            initial="hidden"
            animate="show"
            className="w-full max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-2"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 xl:gap-x-6">
              <div className="relative sm:after:w-[1px] sm:after:h-full sm:after:bg-white/10 sm:after:absolute sm:after:top-0 sm:after:right-0 sm:pr-4">
                <div className="text-2xl xl:text-4xl font-extrabold text-[#F13024] mb-1.5 tabular-nums">
                  <AnimatedNumber target={11} />
                </div>
                <div className="text-[11px] uppercase tracking-[1px] leading-[1.4] max-w-[120px] mx-auto xl:mx-0 text-white/75 font-light">
                  GitHub Repositories
                </div>
              </div>

              <div className="relative sm:after:w-[1px] sm:after:h-full sm:after:bg-white/10 sm:after:absolute sm:after:top-0 sm:after:right-0 sm:pr-4">
                <div className="text-2xl xl:text-4xl font-extrabold text-[#F13024] mb-1.5 tabular-nums">
                  <AnimatedNumber target={40} suffix="k/s" />
                </div>
                <div className="text-[11px] uppercase tracking-[1px] leading-[1.4] max-w-[120px] mx-auto xl:mx-0 text-white/75 font-light">
                  MITRDB Rows/s Insert
                </div>
              </div>

              <div className="relative sm:after:w-[1px] sm:after:h-full sm:after:bg-white/10 sm:after:absolute sm:after:top-0 sm:after:right-0 sm:pr-4">
                <div className="text-2xl xl:text-4xl font-extrabold text-[#F13024] mb-1.5 tabular-nums">
                  <AnimatedNumber target={300} suffix="µs" />
                </div>
                <div className="text-[11px] uppercase tracking-[1px] leading-[1.4] max-w-[120px] mx-auto xl:mx-0 text-white/75 font-light">
                  Point Lookup (1M Rows)
                </div>
              </div>

              <div className="relative">
                <div className="text-2xl xl:text-4xl font-extrabold text-[#F13024] mb-1.5 tabular-nums">
                  <AnimatedNumber target={2026} />
                </div>
                <div className="text-[11px] uppercase tracking-[1px] leading-[1.4] max-w-[120px] mx-auto xl:mx-0 text-white/75 font-light">
                  BCA Graduate India
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Open Unboxed Tab Layout from awersome-portfolio.netlify.app/about */}
        <motion.div
          variants={fadeIn('left', 0.35)}
          initial="hidden"
          animate="show"
          className="flex flex-col w-full xl:max-w-[50%] min-h-[410px]"
        >
          {/* Tab Headers with animated underline */}
          <div className="flex flex-wrap justify-center xl:justify-start gap-x-6 xl:gap-x-8 mx-auto xl:mx-0 mb-7">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer capitalize text-base xl:text-lg relative pb-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none ${
                    isActive
                      ? 'text-[#F13024] font-semibold after:w-full after:h-[2px] after:bg-[#F13024] after:absolute after:-bottom-1 after:left-0'
                      : 'text-white/75 hover:text-white font-light'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Unboxed Tab Content rows */}
          <AnimatePresence mode="wait">
            {activeTab === 'skills' && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-1 flex flex-col gap-y-5 items-center xl:items-start text-center xl:text-left"
              >
                {skillsTiers.map((tier) => (
                  <div key={tier.title} className="w-full">
                    <div className="font-semibold text-[#F13024] mb-1.5 text-sm sm:text-base">
                      {tier.title}
                    </div>
                    <div className="space-y-1">
                      {tier.groups.map((grp) => (
                        <div
                          key={grp.label}
                          className="text-xs sm:text-sm text-white/80 font-light leading-relaxed"
                        >
                          <strong className="text-white font-medium">
                            {grp.label}:
                          </strong>{' '}
                          {grp.items.join(' · ')}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'roadmap' && (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-2 flex flex-col gap-y-5 items-center xl:items-start text-center xl:text-left"
              >
                {mitrdbRoadmap.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col md:flex-row gap-x-2 items-center xl:items-baseline text-white/75"
                  >
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="hidden md:flex text-[#F13024]">—</div>
                    <div className="font-light text-sm text-white/70">
                      {item.stage}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'credentials' && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-2 flex flex-col gap-y-5 items-center xl:items-start text-center xl:text-left"
              >
                {credentialsData.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col md:flex-row gap-x-2 items-center xl:items-baseline text-white/75"
                  >
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="hidden md:flex text-[#F13024]">—</div>
                    <div className="font-light text-sm text-white/70">
                      {item.stage}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'interests' && (
              <motion.div
                key="interests"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-2 flex flex-col gap-y-5 items-center xl:items-start text-center xl:text-left"
              >
                {interestsData.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col md:flex-row gap-x-2 items-center xl:items-baseline text-white/75"
                  >
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="hidden md:flex text-[#F13024]">—</div>
                    <div className="font-light text-sm text-white/70">
                      {item.stage}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
