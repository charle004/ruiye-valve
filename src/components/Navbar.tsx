import { useState } from 'react';
import { Globe, List, X, ArrowUpRight } from '@phosphor-icons/react';
import { BrandMark } from './BrandMark';
import type { Lang, SiteContent } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  content: SiteContent['nav'];
}

export function Navbar({ lang, onToggleLang, content }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[72px] border-b border-white/[0.08] bg-[#090A0C]/85 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D1A] rounded-[2px]"
        >
          <BrandMark className="w-8 h-8 text-[#F4F5F7] transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight text-[#F4F5F7] whitespace-nowrap">
              {content.brandCn}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#98A0AC] mt-1 whitespace-nowrap">
              {content.brandEn}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary">
          {content.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#B8C0CC] hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[3px] border border-white/[0.14] text-xs font-mono-tech text-[#D1D6DF] hover:text-white hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap"
            aria-label={lang === 'zh' ? 'Switch to English' : '切换为中文'}
          >
            <Globe size={15} weight="regular" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <a
            href="#inquiry"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[3px] bg-[#D44B0D] hover:bg-[#E85D1A] active:scale-[0.98] text-white text-sm font-medium transition-all whitespace-nowrap"
          >
            <span>{content.cta}</span>
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 h-9 px-2.5 rounded-[3px] border border-white/[0.14] text-xs font-mono-tech text-[#D1D6DF]"
          >
            <Globe size={15} />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-[3px] border border-white/[0.14] text-[#F4F5F7]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-white/[0.1] bg-[#0D0F13] px-4 py-4 space-y-3">
          {content.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-[#D1D6DF] hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#inquiry"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full h-11 rounded-[3px] bg-[#D44B0D] text-white text-sm font-medium mt-2"
          >
            <span>{content.cta}</span>
            <ArrowUpRight size={16} weight="bold" />
          </a>
        </div>
      )}
    </header>
  );
}
