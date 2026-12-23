import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface HeroSectionProps {
  content: SiteContent['hero'];
}

export function HeroSection({ content }: HeroSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] pt-24 pb-12 lg:pt-24 lg:pb-14 flex items-center bg-[#090A0C] bg-molten-radial overflow-hidden"
    >
      <div className="absolute inset-0 bg-blueprint-grid opacity-55 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF7433]"
            >
              {content.eyebrow}
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl xl:text-[58px] font-semibold tracking-tight leading-[1.12] text-[#F4F5F7]"
            >
              <span className="block">{content.headlineLine1}</span>
              <span className="block text-[#D8DDE6] mt-1">{content.headlineLine2}</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#98A0AC] leading-relaxed max-w-[46ch]"
            >
              {content.subtext}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[3px] bg-[#D44B0D] hover:bg-[#E85D1A] active:scale-[0.98] text-white text-sm sm:text-[15px] font-medium transition-all whitespace-nowrap"
              >
                <span>{content.primaryCta}</span>
                <ArrowUpRight size={17} weight="bold" />
              </a>

              <a
                href="#process"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[3px] border border-white/[0.18] bg-[#111317]/80 hover:border-white/35 hover:bg-[#171A20] active:scale-[0.98] text-[#F4F5F7] text-sm sm:text-[15px] font-medium transition-all whitespace-nowrap"
              >
                <span>{content.secondaryCta}</span>
                <ArrowRight size={16} weight="regular" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative p-2 sm:p-3 border border-white/[0.1] bg-[#111317]/90 rounded-[4px]">
              <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-[#E85D1A]" aria-hidden="true" />
              <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-[#E85D1A]" aria-hidden="true" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#0B0C0F]">
                <img
                  src="./images/hero-pouring.jpg"
                  alt={content.imageAlt}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#090A0C]/45 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
