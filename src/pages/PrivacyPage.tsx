import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-stone-300">
      <div className="space-y-4 border-b border-stone-800 pb-8">
        <span className="text-xs font-semibold text-[#d4af37] tracking-[0.25em] uppercase">Legal & Compliance</span>
        <h1 className="font-serif text-4xl font-bold text-stone-100">Privacy Policy</h1>
        <p className="text-xs text-stone-500">Last updated: January 2026</p>
      </div>

      <div className="space-y-6 text-sm font-light leading-relaxed">
        <h3 className="font-serif text-xl font-bold text-stone-100">1. Introduction</h3>
        <p>
          Aurelia Residences & Estates ("we", "our", or "us") respects your privacy and is committed to protecting your personal data under international private client fiduciary standards.
        </p>

        <h3 className="font-serif text-xl font-bold text-stone-100">2. Information We Collect</h3>
        <p>
          We collect personal identification information, contact details, financial capability verifications, and property preference data when you submit enquiries or register for private portfolio access.
        </p>

        <h3 className="font-serif text-xl font-bold text-stone-100">3. Confidentiality & Security</h3>
        <p>
          All client records are protected by cryptographic encryption and Aurelia Private Client Privilege protocols. We never sell or disclose client data to unauthorized third parties.
        </p>
      </div>
    </div>
  );
};
