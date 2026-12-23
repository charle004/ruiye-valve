import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SITE_CONTENT, type Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StandardsMarquee } from './components/StandardsMarquee';
import { ProcessShowcase } from './components/ProcessShowcase';
import { ProductBento } from './components/ProductBento';
import { QualityTraceLab } from './components/QualityTraceLab';
import { FoundryBaseSection } from './components/FoundryBaseSection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const content = SITE_CONTENT[lang];
  const alloyOptions = content.qualityLab.alloys.map((a) => a.code);

  const toggleLang = () => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#090A0C] text-[#F4F5F7]">
        <Navbar lang={lang} onToggleLang={toggleLang} content={content.nav} />
        <main>
          <HeroSection content={content.hero} />
          <StandardsMarquee items={content.marqueeItems} />
          <ProcessShowcase content={content.process} />
          <ProductBento content={content.products} />
          <QualityTraceLab content={content.qualityLab} />
          <FoundryBaseSection content={content.base} />
          <InquirySection content={content.inquiry} alloyOptions={alloyOptions} />
        </main>
        <Footer nav={content.nav} footer={content.footer} />
      </div>
    </MotionConfig>
  );
}

export default App;
