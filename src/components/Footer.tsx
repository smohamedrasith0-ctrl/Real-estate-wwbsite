import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  settings: any;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, settings }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-stone-800">
          {/* Brand Info */}
          <div className="space-y-6">
            <div
              onClick={() => {
                const count = (window as any).__aurelia_taps = ((window as any).__aurelia_taps || 0) + 1;
                if (count >= 5) {
                  (window as any).__aurelia_taps = 0;
                  setCurrentPage('admin-login');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-3 cursor-pointer select-none"
              title="Aurelia Estates"
            >
              <div className="w-10 h-10 rounded-full border-2 border-sky-400 flex items-center justify-center bg-stone-800 shadow-lg">
                <span className="font-serif text-sky-400 font-bold text-xl tracking-tighter">A</span>
              </div>
              <div>
                <h3 className="font-serif tracking-widest text-lg font-bold uppercase text-white">
                  {settings?.company_name || 'Aurelia'}
                </h3>
                <p className="text-[9px] tracking-[0.25em] text-sky-400 uppercase font-bold font-sans">
                  Residences & Estates
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              {settings?.tagline || 'Exquisite Properties for Discerning Clients. Representing elite architectural masterpieces across global financial and cultural capitals.'}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href={settings?.instagram || '#'} className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-sky-400 hover:border-sky-400 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={settings?.facebook || '#'} className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-sky-400 hover:border-sky-400 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={settings?.twitter || '#'} className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-sky-400 hover:border-sky-400 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={settings?.linkedin || '#'} className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-stone-300 hover:text-sky-400 hover:border-sky-400 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-white text-lg font-bold uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <button onClick={() => { setCurrentPage('properties'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Exclusive Properties
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('services'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Private Advisory Services
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Our Heritage & Team
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('testimonials'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Client Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('faqs'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('contact'); window.scrollTo(0,0); }} className="hover:text-sky-400 transition-colors">
                  Contact Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="font-serif text-white text-lg font-bold uppercase tracking-wider">Headquarters</h4>
            <div className="space-y-4 text-sm font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>{settings?.address || '742 Evergreen Terrace, Penthouse Suite 400, Beverly Hills, CA 90210'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${settings?.phone}`} className="hover:text-sky-400 transition-colors font-semibold">
                  {settings?.phone || '+1 (800) 555-0199'}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${settings?.email}`} className="hover:text-sky-400 transition-colors font-semibold">
                  {settings?.email || 'concierge@aurelia-estates.com'}
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter / Private Portfolio */}
          <div className="space-y-6">
            <h4 className="font-serif text-white text-lg font-bold uppercase tracking-wider">Private Portfolio</h4>
            <p className="text-sm text-stone-400 font-light">
              Subscribe to receive private off-market listings and luxury real estate market insights directly to your inbox.
            </p>
            {subscribed ? (
              <div className="p-4 bg-stone-800 border border-sky-400 text-sky-300 text-sm rounded-lg font-bold">
                Thank you. You have been added to our private client advisory list.
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 shadow"
                >
                  <span>Request Access</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 gap-4 font-semibold">
          <p>© {new Date().getFullYear()} {settings?.company_name || 'Aurelia Residences & Estates'}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => { setCurrentPage('privacy'); window.scrollTo(0,0); }} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => { setCurrentPage('terms'); window.scrollTo(0,0); }} className="hover:text-white transition-colors">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
