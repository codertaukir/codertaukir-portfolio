import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { fadeIn } from '../variants';

const directChannels = [
  {
    name: 'GitHub',
    handle: 'github.com/codertaukir',
    detail: '12 public repositories · MITRDB in Rust · Full-Stack Web Apps',
    href: 'https://github.com/codertaukir',
    iconSvg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/codertaukir',
    detail: 'Connect for freelance projects, full-stack roles & collaborations',
    href: 'https://linkedin.com/in/codertaukir',
    iconSvg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: 'instagram.com/codertaukir',
    detail: 'Direct message for quick chats & developer updates',
    href: 'https://instagram.com/codertaukir',
    iconSvg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

export default function ContactView() {
  return (
    <div className="w-full min-h-[calc(100vh-90px)] py-12 flex items-center px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      <div className="container mx-auto max-w-[1000px] text-center">
        <motion.h2
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          className="h2 text-white mb-4"
        >
          Let&apos;s <span className="text-[#F13024]">connect.</span>
        </motion.h2>

        <motion.p
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          animate="show"
          className="max-w-lg mx-auto text-white/60 font-light text-[15px] leading-[1.8] mb-12"
        >
          I take on freelance projects in full-stack development, backend APIs, Android, and AI integrations. If it&apos;s a good fit, I reply fast.
        </motion.p>

        {/* 3 Clean Borderless Social Tiles matching ServiceSlider.tsx style */}
        <motion.div
          variants={fadeIn('up', 0.45)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
          {directChannels.map((ch) => (
            <a
              key={ch.name}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[rgba(65,47,123,0.22)] hover:bg-[rgba(89,65,169,0.28)] rounded-2xl px-6 py-8 flex flex-col justify-between min-h-[240px] border border-white/[0.06] group cursor-pointer transition-all duration-300"
            >
              <div>
                <div className="text-[#F13024] mb-5">{ch.iconSvg}</div>
                <div className="text-lg font-medium text-white mb-1">
                  {ch.name}
                </div>
                <div className="text-xs font-mono text-white/50 mb-3">
                  {ch.handle}
                </div>
                <p className="text-white/60 font-light text-sm leading-normal">
                  {ch.detail}
                </p>
              </div>

              <div className="mt-6">
                <ArrowUpRight className="w-6 h-6 text-white group-hover:rotate-45 group-hover:text-[#F13024] transition-all duration-300" />
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
