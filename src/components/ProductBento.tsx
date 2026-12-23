import { motion, useReducedMotion } from 'motion/react';
import { Check, Cube, Wrench } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface ProductBentoProps {
  content: SiteContent['products'];
}

export function ProductBento({ content }: ProductBentoProps) {
  const reduce = useReducedMotion();
  const [valveItem, impellerItem, moldItem, deliveryItem] = content.items;

  return (
    <section id="products" className="py-20 lg:py-28 bg-[#0D0F13] border-t border-white/[0.06]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FF7433]">
            {content.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#F4F5F7]">
            {content.title}
          </h2>
          <p className="text-base text-[#98A0AC] leading-relaxed">{content.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Cell 1: High-pressure valve bodies */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 border border-white/[0.09] bg-[#111317] rounded-[4px] overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0B0E]">
              <img
                src={valveItem.image}
                alt={valveItem.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
                  {valveItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#98A0AC] leading-relaxed">
                  {valveItem.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.07] font-mono-tech text-xs text-[#D1D6DF]">
                {valveItem.spec}
              </div>
            </div>
          </motion.article>

          {/* Cell 2: Plugs, discs & impellers */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 border border-white/[0.09] bg-[#111317] rounded-[4px] overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#0A0B0E]">
              <img
                src={impellerItem.image}
                alt={impellerItem.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
                  {impellerItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#98A0AC] leading-relaxed">
                  {impellerItem.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.07] font-mono-tech text-xs text-[#D1D6DF]">
                {impellerItem.spec}
              </div>
            </div>
          </motion.article>

          {/* Cell 3: Engineered blueprint panel for In-house aluminum tooling */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-5 border border-[#E85D1A]/35 bg-[#121010] bg-blueprint-grid rounded-[4px] p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[#FF7433]">
                <Wrench size={22} weight="duotone" />
                <Cube size={22} weight="duotone" />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
                  {moldItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#B0B7C3] leading-relaxed">
                  {moldItem.description}
                </p>
              </div>

              {moldItem.highlights && (
                <ul className="space-y-3 pt-2">
                  {moldItem.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E2E6ED]">
                      <Check size={16} weight="bold" className="text-[#FF7433] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-4 border-t border-white/[0.1] font-mono-tech text-xs text-[#FF7433]">
              {moldItem.spec}
            </div>
          </motion.article>

          {/* Cell 4: Export-ready CNC & 3.1 documentation */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-7 border border-white/[0.09] bg-[#111317] rounded-[4px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
          >
            <div className="sm:col-span-6 bg-[#0A0B0E] min-h-[240px]">
              <img
                src={deliveryItem.image}
                alt={deliveryItem.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F5F7]">
                  {deliveryItem.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#98A0AC] leading-relaxed">
                  {deliveryItem.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.07] font-mono-tech text-xs text-[#D1D6DF]">
                {deliveryItem.spec}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
