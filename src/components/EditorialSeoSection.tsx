import React, { useState } from 'react';
import { ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';
import type { EditorialSeoContent } from '../i18n/seoEditorial';
import type { UiStrings } from '../i18n/ui';

interface EditorialSeoSectionProps {
  editorial: EditorialSeoContent;
  ui: UiStrings;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({
  editorial,
  ui,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 no-print">
      {/* Editorial SEO Guide */}
      <section
        id="guide"
        className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl text-balance">
          {editorial.guideHeading}
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600 leading-relaxed">
          {editorial.guideIntro}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {editorial.sections.map((sec, idx) => (
            <article key={sec.title} className="border-t border-slate-100 pt-4">
              <h3 className="text-sm font-bold text-slate-900">
                0{idx + 1}. {sec.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </article>
          ))}
        </div>

        {/* Transparent Client-Side Notice */}
        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 leading-relaxed">
          <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{ui.transparentNotice}</p>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section
        id="faq"
        className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-slate-900">{editorial.faqHeading}</h2>
        <div className="mt-4 divide-y divide-slate-200">
          {editorial.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-start text-sm font-semibold text-slate-900 hover:text-[#1E40AF] min-h-[40px]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contextual Affiliate Recommendations */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">{ui.affiliateTitle}</h2>
        <p className="mt-1 text-xs text-slate-600">{ui.affiliateSubtitle}</p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ui.affiliateItems.map((item) => {
            const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.query)}&tag=bastelar-21`;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  <span>{item.cta}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] text-slate-500">{ui.affiliateDisclosure}</p>
      </section>
    </div>
  );
};
