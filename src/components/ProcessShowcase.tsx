import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ShieldCheck } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface ProcessShowcaseProps {
  content: SiteContent['process'];
}

export function ProcessShowcase({ content }: ProcessShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const activeStage = content.stages[activeIndex] ?? content.stages[0];

  return (
    <section id="process" className="py-20 lg:py-28 bg-[#090A0C]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#F4F5F7]">
            {content.title}
          </h2>
          <p className="text-base text-[#98A0AC] leading-relaxed">{content.subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={content.title}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8"
        >
          {content.stages.map((stage, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`relative text-left px-4 py-3.5 rounded-[4px] border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#E85D1A]/70 bg-[#15181F] text-[#F4F5F7]'
                    : 'border-white/[0.08] bg-[#101216] text-[#8E96A4] hover:border-white/20 hover:text-[#D1D6DF]'
                }`}
              >
                <span
                  className={`block font-mono-tech text-xs mb-1 ${
                    isActive ? 'text-[#FF7433]' : 'text-[#6C7480]'
                  }`}
                >
                  STEP {stage.code}
                </span>
                <span className="block text-sm font-medium leading-snug">{stage.shortTitle}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeStageLine"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E85D1A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="border border-white/[0.09] bg-[#111317] rounded-[4px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 bg-[#0B0D10] border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                <div className="aspect-[16/10] w-full h-full overflow-hidden">
                  <img
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="font-mono-tech text-xs text-[#FF7433] tracking-[0.14em]">
                    NODE {activeStage.code} / 06
                  </div>
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F4F5F7] leading-snug">
                    {activeStage.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#98A0AC] leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                    {activeStage.params.map((param) => (
                      <div
                        key={param.label}
                        className="p-3.5 rounded-[3px] bg-[#0B0D10] border border-white/[0.07]"
                      >
                        <div className="text-xs text-[#8E96A4] mb-1.5">{param.label}</div>
                        <div className="font-mono-tech text-sm font-medium text-[#F4F5F7]">
                          {param.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-[3px] bg-[#18120F] border border-[#E85D1A]/30 flex items-start gap-3">
                    <ShieldCheck size={20} weight="duotone" className="text-[#FF7433] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-[#FF7433]">{content.gateLabel}</div>
                      <p className="text-xs sm:text-sm text-[#D6DCE5] leading-relaxed">
                        {activeStage.qualityGate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
