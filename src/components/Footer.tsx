import { BrandMark } from './BrandMark';
import type { SiteContent } from '../data/content';

interface FooterProps {
  nav: SiteContent['nav'];
  footer: SiteContent['footer'];
}

export function Footer({ nav, footer }: FooterProps) {
  return (
    <footer className="bg-[#07080A] border-t border-white/[0.08] py-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-7 h-7 text-[#F4F5F7]" />
              <span className="font-display text-base font-semibold text-[#F4F5F7]">
                {nav.brandCn}
              </span>
            </div>
            <p className="text-sm text-[#8E96A4] max-w-xl">{footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-6" aria-label="Footer">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#98A0AC] hover:text-[#F4F5F7] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7E8794]">
          <span>{footer.rights}</span>
          <span className="font-mono-tech">{footer.icpNote}</span>
        </div>
      </div>
    </footer>
  );
}
