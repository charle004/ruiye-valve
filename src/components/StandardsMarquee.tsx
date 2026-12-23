interface StandardsMarqueeProps {
  items: string[];
}

export function StandardsMarquee({ items }: StandardsMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <section
      aria-label="Standards and Alloys"
      className="border-y border-white/[0.08] bg-[#0D0F13] py-4 overflow-hidden select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-mono-tech text-xs sm:text-[13px] tracking-[0.14em] text-[#B8C0CC] px-6 whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#E85D1A]/70 font-mono-tech text-xs" aria-hidden="true">
              /
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
