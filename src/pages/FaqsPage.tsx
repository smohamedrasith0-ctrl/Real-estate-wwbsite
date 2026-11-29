import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FaqsPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Aurelia ensure discretion during property acquisitions?',
      a: 'We adhere to strict non-disclosure agreements, utilize anonymous holding entities, and manage off-market private viewings to ensure complete confidentiality for our high-profile clients.'
    },
    {
      q: 'Can international buyers acquire properties through Aurelia?',
      a: 'Yes. Our international division coordinates legal counsel, cross-border currency structuring, tax advisory, and residency acquisition alongside property transactions.'
    },
    {
      q: 'What is required to list an estate with Aurelia?',
      a: 'All listings undergo a rigorous valuation appraisal, architectural review, and verification of title deeds before being accepted into our exclusive global portfolio.'
    },
    {
      q: 'Do you offer off-market private portfolio viewings?',
      a: 'Over 40% of our luxury transactions occur off-market. Registered private clients gain access to unlisted penthouses, private islands, and coastal estates.'
    },
    {
      q: 'What property management services are provided after purchase?',
      a: 'Our white-glove asset management team oversees security, maintenance, staff recruitment, and financial accounting for absentee owners worldwide.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 bg-white text-stone-900">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Support & Guidance</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900">Frequently Asked Questions</h1>
        <p className="text-stone-600 text-sm font-light">
          Everything you need to know about our luxury real estate acquisition and advisory services.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-lg transition-all">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 text-stone-900 hover:text-sky-600 font-bold"
              >
                <span className="font-serif text-lg">{faq.q}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-sky-500" /> : <ChevronDown className="w-5 h-5 text-stone-400" />}
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm text-stone-700 font-light leading-relaxed border-t border-stone-200 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
