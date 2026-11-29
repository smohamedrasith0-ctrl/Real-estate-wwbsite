import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-stone-300">
      <div className="space-y-4 border-b border-stone-800 pb-8">
        <span className="text-xs font-semibold text-[#d4af37] tracking-[0.25em] uppercase">Legal & Compliance</span>
        <h1 className="font-serif text-4xl font-bold text-stone-100">Terms and Conditions</h1>
        <p className="text-xs text-stone-500">Last updated: January 2026</p>
      </div>

      <div className="space-y-6 text-sm font-light leading-relaxed">
        <h3 className="font-serif text-xl font-bold text-stone-100">1. Acceptance of Terms</h3>
        <p>
          By accessing the Aurelia Residences & Estates website, you agree to be bound by these terms of service and all applicable luxury brokerage regulations.
        </p>

        <h3 className="font-serif text-xl font-bold text-stone-100">2. Property Information & Pricing</h3>
        <p>
          All property valuations, specifications, square footage, and availability details are subject to change without notice and require formal verification during escrow.
        </p>

        <h3 className="font-serif text-xl font-bold text-stone-100">3. Intellectual Property</h3>
        <p>
          All architectural photographs, branding, layouts, and text content are the exclusive intellectual property of Aurelia Residences & Estates.
        </p>
      </div>
    </div>
  );
};
