import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Atom,
  Barcode,
  CheckCircle,
  Fire,
  MagnifyingGlass,
  WarningCircle,
} from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface QualityTraceLabProps {
  content: SiteContent['qualityLab'];
}

export function QualityTraceLab({ content }: QualityTraceLabProps) {
  const [selectedAlloyId, setSelectedAlloyId] = useState(content.alloys[0].id);
  const [query, setQuery] = useState(content.heatRecords[0].heatNo);
  const [activeHeatNo, setActiveHeatNo] = useState(content.heatRecords[0].heatNo);
  const [isSearching, setIsSearching] = useState(false);
  const reduce = useReducedMotion();

  const activeAlloy = content.alloys.find((a) => a.id === selectedAlloyId) ?? content.alloys[0];
  const matchedRecord = content.heatRecords.find(
    (r) => r.heatNo.toLowerCase() === activeHeatNo.trim().toLowerCase(),
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) return;
    setIsSearching(true);
    window.setTimeout(() => {
      setActiveHeatNo(cleaned);
      setIsSearching(false);
    }, 220);
  };

  const handleSelectSample = (heatNo: string) => {
    setQuery(heatNo);
    setActiveHeatNo(heatNo);
  };

  return (
    <section id="quality" className="py-20 lg:py-28 bg-[#090A0C] border-t border-white/[0.06]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#F4F5F7]">
            {content.title}
          </h2>
          <p className="text-base text-[#98A0AC] leading-relaxed">{content.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left pane: Alloy metallurgy selector */}
          <div className="lg:col-span-5 border border-white/[0.09] bg-[#111317] rounded-[4px] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-[#F4F5F7]">
                <Atom size={20} weight="duotone" className="text-[#FF7433]" />
                <h3 className="font-display text-lg font-semibold">{content.alloyTabTitle}</h3>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label={content.alloyTabTitle}>
                {content.alloys.map((alloy) => {
                  const active = alloy.id === activeAlloy.id;
                  return (
                    <button
                      key={alloy.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedAlloyId(alloy.id)}
                      className={`px-3 py-1.5 rounded-[3px] text-xs font-mono-tech border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D44B0D] border-[#D44B0D] text-white'
                          : 'bg-[#0B0D10] border-white/[0.1] text-[#B8C0CC] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {alloy.code}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAlloy.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5 pt-2"
                >
                  <div className="p-4 rounded-[3px] bg-[#0B0D10] border border-white/[0.07] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-base font-semibold text-[#F4F5F7]">
                        {activeAlloy.code}
                      </span>
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-[2px] bg-[#E85D1A]/15 text-[#FF7433]">
                        {activeAlloy.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#98A0AC]">{activeAlloy.standard}</p>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#98A0AC] mb-2.5">
                      {content.compositionLabel}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                      {activeAlloy.composition.map((el) => (
                        <div
                          key={el.element}
                          className="p-3 rounded-[3px] bg-[#0B0D10] border border-white/[0.07]"
                        >
                          <div className="font-mono-tech text-xs text-[#FF7433]">{el.element}</div>
                          <div className="font-mono-tech text-sm font-medium text-[#F4F5F7] mt-1">
                            {el.range}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div className="p-3.5 rounded-[3px] bg-[#0B0D10] border border-white/[0.07]">
                      <div className="flex items-center gap-1.5 text-xs text-[#98A0AC] mb-1">
                        <Fire size={14} className="text-[#FF7433]" />
                        <span>{content.heatTreatLabel}</span>
                      </div>
                      <div className="text-sm text-[#E5E9F0]">{activeAlloy.heatTreatment}</div>
                    </div>

                    <div className="p-3.5 rounded-[3px] bg-[#0B0D10] border border-white/[0.07]">
                      <div className="text-xs text-[#98A0AC] mb-1">{content.applicationLabel}</div>
                      <div className="text-sm text-[#E5E9F0] leading-relaxed">
                        {activeAlloy.application}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right pane: Interactive Heat No. 3.1 Traceability Console */}
          <div className="lg:col-span-7 border border-white/[0.11] bg-[#111317] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Barcode size={20} weight="duotone" className="text-[#FF7433]" />
                <h3 className="font-display text-lg font-semibold text-[#F4F5F7]">
                  {content.traceTitle}
                </h3>
              </div>
              <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-[2px] border border-[#E85D1A]/35 bg-[#E85D1A]/10 text-[#FF7433]">
                {content.traceBadge}
              </span>
            </div>

            <p className="text-sm text-[#98A0AC]">{content.traceHint}</p>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="heat-no-input" className="sr-only">
                {content.searchPlaceholder}
              </label>
              <div className="relative flex-1">
                <MagnifyingGlass
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E96A4] pointer-events-none"
                />
                <input
                  id="heat-no-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={content.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-4 rounded-[3px] bg-[#090A0C] border border-white/[0.14] focus:border-[#E85D1A] focus:outline-none text-sm font-mono-tech text-[#F4F5F7] placeholder:text-[#7E8794]"
                />
              </div>
              <button
                type="submit"
                className="h-11 px-5 rounded-[3px] bg-[#D44B0D] hover:bg-[#E85D1A] active:scale-[0.98] text-white text-sm font-medium transition-all cursor-pointer whitespace-nowrap"
              >
                {content.searchAction}
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#8E96A4] mr-1">{content.sampleLabel}:</span>
              {content.heatRecords.map((rec) => {
                const isSelected = rec.heatNo === activeHeatNo;
                return (
                  <button
                    key={rec.heatNo}
                    type="button"
                    onClick={() => handleSelectSample(rec.heatNo)}
                    className={`font-mono-tech px-2.5 py-1 rounded-[2px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#E85D1A] bg-[#E85D1A]/15 text-[#FF7433]'
                        : 'border-white/[0.1] bg-[#0B0D10] text-[#B8C0CC] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {rec.heatNo}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 rounded-[3px] bg-[#090A0C] border border-white/[0.08] p-5">
              {isSearching ? (
                <div className="space-y-4 animate-pulse" aria-live="polite">
                  <div className="h-5 w-48 bg-white/[0.08] rounded-[2px]" />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="h-16 bg-white/[0.05] rounded-[2px]" />
                    <div className="h-16 bg-white/[0.05] rounded-[2px]" />
                    <div className="h-16 bg-white/[0.05] rounded-[2px]" />
                    <div className="h-16 bg-white/[0.05] rounded-[2px]" />
                  </div>
                  <div className="h-20 bg-white/[0.05] rounded-[2px]" />
                </div>
              ) : !matchedRecord ? (
                <div className="py-10 text-center space-y-3">
                  <WarningCircle size={32} className="text-[#FF7433] mx-auto" />
                  <p className="text-sm text-[#B8C0CC] max-w-md mx-auto">{content.notFoundText}</p>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={matchedRecord.heatNo}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
                      <div>
                        <div className="font-mono-tech text-lg font-semibold text-[#F4F5F7]">
                          {matchedRecord.heatNo}
                        </div>
                        <div className="text-sm text-[#B8C0CC] mt-0.5">{matchedRecord.partName}</div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#16291E] border border-[#2C6B46] text-[#6EE7A0] font-mono-tech text-xs">
                        <CheckCircle size={15} weight="fill" />
                        <span>OES & 3.1 PASS</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-[2px] bg-[#111317] border border-white/[0.06]">
                        <div className="text-[11px] text-[#8E96A4]">{content.fields.alloy}</div>
                        <div className="font-mono-tech text-xs sm:text-sm text-[#F4F5F7] mt-1">
                          {matchedRecord.alloy}
                        </div>
                      </div>
                      <div className="p-3 rounded-[2px] bg-[#111317] border border-white/[0.06]">
                        <div className="text-[11px] text-[#8E96A4]">{content.fields.pourTemp}</div>
                        <div className="font-mono-tech text-xs sm:text-sm text-[#FF7433] mt-1">
                          {matchedRecord.pourTemp} · {matchedRecord.pourTime}
                        </div>
                      </div>
                      <div className="p-3 rounded-[2px] bg-[#111317] border border-white/[0.06]">
                        <div className="text-[11px] text-[#8E96A4]">{content.fields.shellLayers}</div>
                        <div className="text-xs sm:text-sm text-[#F4F5F7] mt-1">
                          {matchedRecord.shellLayers}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-[2px] bg-[#111317] border border-white/[0.06] space-y-3">
                        <div className="text-xs font-medium text-[#D1D6DF]">
                          {content.fields.spectroTitle}
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          {(['c', 'cr', 'ni', 'mo'] as const).map((key) => (
                            <div key={key} className="p-2 rounded-[2px] bg-[#090A0C]">
                              <div className="font-mono-tech text-[11px] uppercase text-[#8E96A4]">
                                {key}
                              </div>
                              <div className="font-mono-tech text-xs font-semibold text-[#F4F5F7] mt-0.5">
                                {matchedRecord.spectrometer[key]}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-[2px] bg-[#111317] border border-white/[0.06] space-y-3">
                        <div className="text-xs font-medium text-[#D1D6DF]">
                          {content.fields.mechTitle}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex justify-between gap-2 bg-[#090A0C] px-2.5 py-1.5 rounded-[2px]">
                            <span className="text-[#8E96A4]">{content.fields.tensile}</span>
                            <span className="font-mono-tech text-[#F4F5F7]">
                              {matchedRecord.mechanical.tensile}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 bg-[#090A0C] px-2.5 py-1.5 rounded-[2px]">
                            <span className="text-[#8E96A4]">{content.fields.yieldStr}</span>
                            <span className="font-mono-tech text-[#F4F5F7]">
                              {matchedRecord.mechanical.yieldStr}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 bg-[#090A0C] px-2.5 py-1.5 rounded-[2px]">
                            <span className="text-[#8E96A4]">{content.fields.elongation}</span>
                            <span className="font-mono-tech text-[#F4F5F7]">
                              {matchedRecord.mechanical.elongation}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 bg-[#090A0C] px-2.5 py-1.5 rounded-[2px]">
                            <span className="text-[#8E96A4]">{content.fields.hardness}</span>
                            <span className="font-mono-tech text-[#F4F5F7]">
                              {matchedRecord.mechanical.hardness}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                      <div className="p-3 rounded-[2px] bg-[#111317] border border-white/[0.06]">
                        <span className="text-[#8E96A4] block mb-1">{content.fields.heatTreat}</span>
                        <span className="text-[#E2E6ED]">{matchedRecord.heatTreat}</span>
                      </div>
                      <div className="p-3 rounded-[2px] bg-[#111317] border border-white/[0.06]">
                        <span className="text-[#8E96A4] block mb-1">{content.fields.ndt}</span>
                        <span className="text-[#E2E6ED]">{matchedRecord.ndt}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono-tech text-xs text-[#8E96A4]">
                      <span>{content.fields.certNo}</span>
                      <span className="text-[#FF7433]">{matchedRecord.certNo}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
