import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { fadeIn } from '../variants';

interface PrincipleSlide {
  badge: string;
  principleTitle: string;
  subtitle: string;
  explanation: string;
}

const workingPrinciples: PrincipleSlide[] = [
  {
    badge: '01',
    principleTitle: "I'd rather ask a question than guess wrong.",
    subtitle: 'Requirement Clarity',
    explanation:
      'Instead of making silent assumptions that lead to wasted engineering time, I clarify edge cases, data boundaries, and user expectations upfront before writing code.',
  },
  {
    badge: '02',
    principleTitle: 'I write code I can explain line by line.',
    subtitle: 'Zero Black Boxes',
    explanation:
      'Whether it is an Express authentication middleware, a React 19 Redux store, or a 4 KB B+Tree page split in MITRDB, I never ship copy-pasted magic that I cannot explain.',
  },
  {
    badge: '03',
    principleTitle: "I don't ship things I haven't tested.",
    subtitle: 'Verification First',
    explanation:
      'On MITRDB, that meant running hard power cuts on a QEMU VM and SIGKILL crashes under concurrent writers to verify zero phantom rows. On web apps, every flow is verified.',
  },
  {
    badge: '04',
    principleTitle: "If something is out of scope, I'll say so upfront.",
    subtitle: 'Honest Engineering',
    explanation:
      'Every system has trade-offs. Just like the MITRDB README documents exact tested limits alongside known boundaries, I keep project scope and timelines honest from day one.',
  },
];

export default function TestimonialsView() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? workingPrinciples.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === workingPrinciples.length - 1 ? 0 : prev + 1
    );
  };

  const item = workingPrinciples[currentIndex];

  return (
    <div className="w-full min-h-[calc(100vh-90px)] py-12 flex flex-col justify-center text-center px-6 xl:px-0 relative z-10 pb-28 xl:pb-12">
      <div className="container mx-auto max-w-[1150px] h-full flex flex-col justify-center">
        <motion.h2
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          className="h2 mb-8 xl:mb-0 text-white"
        >
          How I <span className="text-[#F13024]">work.</span>
        </motion.h2>

        {/* Exact unboxed floating TestimonialSlider layout from awersome-portfolio.netlify.app/testimonials */}
        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          animate="show"
          className="relative w-full max-w-[980px] mx-auto"
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous principle"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center text-[#F13024] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-10 h-10 stroke-[1.5]" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next principle"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center text-[#F13024] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-10 h-10 stroke-[1.5]" />
          </button>

          {/* Unboxed Slide Content (Directly on canvas like TestimonialSlider.tsx) */}
          <div className="min-h-[340px] flex items-center justify-center px-6 sm:px-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -35 }}
                transition={{ duration: 0.26 }}
                className="flex flex-col items-center md:flex-row gap-x-8 h-full w-full py-8"
              >
                {/* Left: Badge, Name, Position */}
                <div className="w-full max-w-[300px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0 mb-6 md:mb-0">
                  <div className="flex flex-col justify-center text-center">
                    <div className="mb-3 mx-auto w-[90px] h-[90px] rounded-full bg-[rgba(65,47,123,0.3)] border border-white/15 flex items-center justify-center">
                      <span className="text-2xl font-bold text-[#F13024]">
                        {item.badge}
                      </span>
                    </div>

                    <div className="text-lg font-medium text-white">
                      Taukir Khan
                    </div>

                    <div className="text-[12px] uppercase font-extralight tracking-widest text-white/60 mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                </div>

                {/* Right: Vertical Line + Quote Icon + Message (exact TestimonialSlider.tsx classes) */}
                <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20 text-center md:text-left">
                  <div className="mb-4">
                    <Quote className="w-10 h-10 xl:w-14 xl:h-14 text-white/20 mx-auto md:mx-0" />
                  </div>

                  <div className="text-base xl:text-lg text-white font-medium mb-2">
                    {item.principleTitle}
                  </div>

                  <div className="xl:text-base text-sm text-white/70 font-light leading-[1.8]">
                    {item.explanation}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous principle mobile"
              className="sm:hidden p-2 text-[#F13024]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {workingPrinciples.map((p, idx) => (
              <button
                key={p.badge}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to principle ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? 'bg-[#F13024]'
                    : 'bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next principle mobile"
              className="sm:hidden p-2 text-[#F13024]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
