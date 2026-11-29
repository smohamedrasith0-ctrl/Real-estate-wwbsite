import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsPageProps {
  testimonials: Testimonial[];
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ testimonials }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 bg-white text-stone-900">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Client Testimonials</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900">Voices of Distinction</h1>
        <p className="text-stone-700 text-base sm:text-lg font-light leading-relaxed">
          Read unsolicited reviews from our global clientele of investors, founders, and private family offices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.id} className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <div className="flex items-center gap-1 text-sky-500">
                {[...Array(t.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-sky-500" />
                ))}
              </div>
              <p className="text-stone-700 text-sm italic font-light leading-relaxed">
                "{t.comment}"
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-stone-200">
              <img
                src={t.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'}
                alt={t.client_name}
                className="w-12 h-12 rounded-full object-cover border border-sky-300"
              />
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-sm">{t.client_name}</h4>
                <p className="text-xs text-sky-600 font-semibold">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
