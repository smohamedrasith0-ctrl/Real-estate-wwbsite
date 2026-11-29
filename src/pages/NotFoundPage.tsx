import React from 'react';
import { Home, ArrowRight } from 'lucide-react';

interface NotFoundPageProps {
  setCurrentPage: (page: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-32 text-center space-y-6">
      <span className="font-serif text-8xl font-bold text-[#d4af37]">404</span>
      <h1 className="font-serif text-3xl font-bold text-stone-100">Estate Not Found</h1>
      <p className="text-stone-400 text-sm max-w-md mx-auto">
        The page or property you are seeking may have been delisted, sold, or relocated within our private archive.
      </p>
      <div>
        <button
          onClick={() => { setCurrentPage('home'); window.scrollTo(0,0); }}
          className="px-8 py-3.5 bg-[#d4af37] text-black font-semibold text-xs rounded-xl uppercase tracking-wider hover:bg-[#c29f2e] transition-colors inline-flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>
      </div>
    </div>
  );
};
