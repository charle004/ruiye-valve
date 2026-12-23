import { motion, useReducedMotion } from 'motion/react';
import type { SiteContent } from '../data/content';

interface FoundryBaseSectionProps {
  content: SiteContent['base'];
}

export function FoundryBaseSection({ content }: FoundryBaseSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section id="base" className="py-20 lg:py-28 bg-[#0D0F13] border-t border-white/[0.06]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-10">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF7433]">
            {content.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#F4F5F7]">
            {content.title}
          </h2>
          <p className="text-base text-[#98A0AC] leading-relaxed">{content.subtitle}</p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="border border-white/[0.09] rounded-[4px] overflow-hidden bg-[#090A0C]"
        >
          <div className="relative aspect-[21/9] min-h-[240px] w-full overflow-hidden">
            <img
              src="./images/factory-metrology-lab.jpg"
              alt={content.imageAlt}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/20 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] border-t border-white/[0.08]">
            {content.metrics.map((metric) => (
              <div key={metric.label} className="p-6 sm:p-7 space-y-2">
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F5F7]">
                  {metric.value}
                </div>
                <div className="font-mono-tech text-xs text-[#FF7433]">{metric.label}</div>
                <p className="text-sm text-[#98A0AC] leading-relaxed pt-1">{metric.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
