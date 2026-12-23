import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Buildings,
  CheckCircle,
  Clock,
  FileArrowUp,
  IdentificationCard,
  MapPin,
  X,
} from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface InquirySectionProps {
  content: SiteContent['inquiry'];
  alloyOptions: string[];
}

export function InquirySection({ content, alloyOptions }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [alloy, setAlloy] = useState(alloyOptions[0] ?? 'ASTM A351 CF8M');
  const [requirementIdx, setRequirementIdx] = useState(0);
  const [notes, setNotes] = useState('');
  const [fileInfo, setFileInfo] = useState<{ name: string; sizeKb: string } | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileInfo({
      name: file.name,
      sizeKb: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError(content.form.errorRequired);
      return;
    }
    setError('');
    setSubmitting(true);

    window.setTimeout(() => {
      const code = `RFQ-RY-${new Date().getFullYear().toString().slice(-2)}${String(
        Math.floor(1000 + Math.random() * 9000),
      )}`;
      setTicketId(code);
      setSubmitting(false);
    }, 450);
  };

  const handleReset = () => {
    setTicketId(null);
    setName('');
    setCompany('');
    setContact('');
    setNotes('');
    setFileInfo(null);
    setError('');
  };

  return (
    <section id="inquiry" className="py-20 lg:py-28 bg-[#090A0C] border-t border-white/[0.06]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Company registration & direct plant details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.16] text-[#F4F5F7]">
                {content.title}
              </h2>
              <p className="text-base text-[#98A0AC] leading-relaxed">{content.subtitle}</p>
            </div>

            <div className="border border-white/[0.09] bg-[#111317] rounded-[4px] p-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[#F4F5F7]">
                <Buildings size={20} weight="duotone" className="text-[#FF7433]" />
                <span className="font-display text-base font-semibold">{content.directTitle}</span>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-xs text-[#8E96A4] mb-1">{content.companyName}</div>
                  <div className="flex items-start gap-2 text-[#E2E6ED]">
                    <MapPin size={16} className="text-[#FF7433] shrink-0 mt-0.5" />
                    <span>{content.addressValue}</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#8E96A4] mb-1">{content.creditCodeLabel}</div>
                  <div className="flex items-center gap-2 font-mono-tech text-[#E2E6ED]">
                    <IdentificationCard size={16} className="text-[#FF7433] shrink-0" />
                    <span>{content.creditCodeValue}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.07]">
                  <div className="text-xs text-[#8E96A4] mb-1.5">{content.scopeLabel}</div>
                  <p className="text-xs sm:text-sm text-[#B8C0CC] leading-relaxed">
                    {content.scopeValue}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex items-start gap-2 text-xs text-[#D1D6DF]">
                  <Clock size={15} className="text-[#FF7433] shrink-0 mt-0.5" />
                  <span>{content.responsePromise}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive RFQ & Drawing Evaluation form */}
          <div className="lg:col-span-7 border border-white/[0.1] bg-[#111317] rounded-[4px] p-6 sm:p-8">
            {ticketId ? (
              <div className="py-10 text-center space-y-5">
                <CheckCircle size={44} weight="duotone" className="text-[#6EE7A0] mx-auto" />
                <div className="space-y-2">
                  <div className="font-mono-tech text-sm text-[#FF7433]">{ticketId}</div>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F5F7]">
                    {content.form.successTitle}
                  </h3>
                  <p className="text-sm text-[#98A0AC] max-w-lg mx-auto leading-relaxed">
                    {content.form.successBody}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-[3px] border border-white/[0.18] hover:border-white/35 text-sm text-[#F4F5F7] transition-colors cursor-pointer"
                >
                  {content.form.resetBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="rfq-name" className="block text-sm font-medium text-[#D6DCE5]">
                      {content.form.nameLabel} <span className="text-[#FF7433]">*</span>
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={content.form.namePlaceholder}
                      className="w-full h-11 px-3.5 rounded-[3px] bg-[#090A0C] border border-white/[0.15] focus:border-[#E85D1A] focus:outline-none text-sm text-[#F4F5F7] placeholder:text-[#7E8794]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="rfq-company" className="block text-sm font-medium text-[#D6DCE5]">
                      {content.form.companyLabel}
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={content.form.companyPlaceholder}
                      className="w-full h-11 px-3.5 rounded-[3px] bg-[#090A0C] border border-white/[0.15] focus:border-[#E85D1A] focus:outline-none text-sm text-[#F4F5F7] placeholder:text-[#7E8794]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="rfq-contact" className="block text-sm font-medium text-[#D6DCE5]">
                      {content.form.contactLabel} <span className="text-[#FF7433]">*</span>
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={content.form.contactPlaceholder}
                      className="w-full h-11 px-3.5 rounded-[3px] bg-[#090A0C] border border-white/[0.15] focus:border-[#E85D1A] focus:outline-none text-sm text-[#F4F5F7] placeholder:text-[#7E8794]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="rfq-alloy" className="block text-sm font-medium text-[#D6DCE5]">
                      {content.form.alloyLabel}
                    </label>
                    <select
                      id="rfq-alloy"
                      value={alloy}
                      onChange={(e) => setAlloy(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[3px] bg-[#090A0C] border border-white/[0.15] focus:border-[#E85D1A] focus:outline-none text-sm font-mono-tech text-[#F4F5F7]"
                    >
                      {alloyOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#090A0C] text-[#F4F5F7]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-sm font-medium text-[#D6DCE5]">
                    {content.form.requirementLabel}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {content.form.requirements.map((item, idx) => {
                      const active = requirementIdx === idx;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setRequirementIdx(idx)}
                          className={`px-3 py-2.5 rounded-[3px] text-xs font-medium border text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-[#E85D1A] bg-[#E85D1A]/15 text-[#FF7433]'
                              : 'border-white/[0.12] bg-[#090A0C] text-[#B8C0CC] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="rfq-file" className="block text-sm font-medium text-[#D6DCE5]">
                    {content.form.drawingLabel}
                  </label>
                  <input
                    ref={fileInputRef}
                    id="rfq-file"
                    type="file"
                    accept=".step,.stp,.igs,.iges,.pdf,.dwg,.dxf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-[3px] border border-dashed border-white/[0.18] bg-[#090A0C]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileArrowUp size={20} className="text-[#FF7433] shrink-0" />
                      {fileInfo ? (
                        <span className="font-mono-tech text-xs text-[#F4F5F7] truncate">
                          {fileInfo.name} ({fileInfo.sizeKb})
                        </span>
                      ) : (
                        <span className="text-xs text-[#98A0AC]">{content.form.drawingHelper}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {fileInfo && (
                        <button
                          type="button"
                          onClick={() => {
                            setFileInfo(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="p-1.5 text-[#98A0AC] hover:text-white cursor-pointer"
                          aria-label="Remove file"
                        >
                          <X size={14} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-[3px] border border-white/[0.16] hover:border-white/30 text-xs text-[#F4F5F7] cursor-pointer whitespace-nowrap"
                      >
                        {content.form.drawingButton}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="rfq-notes" className="block text-sm font-medium text-[#D6DCE5]">
                    {content.form.notesLabel}
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={content.form.notesPlaceholder}
                    className="w-full p-3.5 rounded-[3px] bg-[#090A0C] border border-white/[0.15] focus:border-[#E85D1A] focus:outline-none text-sm text-[#F4F5F7] placeholder:text-[#7E8794] resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-[#FF7A59]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-8 rounded-[3px] bg-[#D44B0D] hover:bg-[#E85D1A] disabled:opacity-60 active:scale-[0.98] text-white text-sm font-medium transition-all cursor-pointer whitespace-nowrap"
                >
                  {submitting ? content.form.submitting : content.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
