import React, { useState } from 'react';
import { Heart, Menu, X, Shield, Phone, Mail, ChevronRight, User } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  wishlistCount: number;
  openWishlist: () => void;
  adminUser: any;
  onLogout: () => void;
  settings: any;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  wishlistCount,
  openWishlist,
  adminUser,
  onLogout,
  settings,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Properties', id: 'properties' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Team', id: 'team' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNav = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 text-stone-900 backdrop-blur-md border-b border-stone-200 shadow-sm">
      {/* Top Bar */}
      <div className="hidden lg:flex items-center justify-between px-8 py-2 text-xs border-b border-stone-100 bg-stone-50 text-stone-600">
        <div className="flex items-center gap-6">
          <a href={`tel:${settings?.phone}`} className="flex items-center gap-2 hover:text-sky-600 transition-colors">
            <Phone className="w-3.5 h-3.5 text-sky-500" />
            <span className="font-semibold">{settings?.phone || '+1 (800) 555-0199'}</span>
          </a>
          <a href={`mailto:${settings?.email}`} className="flex items-center gap-2 hover:text-sky-600 transition-colors">
            <Mail className="w-3.5 h-3.5 text-sky-500" />
            <span className="font-semibold">{settings?.email || 'concierge@aurelia-estates.com'}</span>
          </a>
        </div>
        <div className="flex items-center gap-6">
          <span className="tracking-widest uppercase text-[10px] font-bold text-sky-600">Private Client Concierge</span>
          {adminUser && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNav('admin')}
                className="flex items-center gap-1.5 text-stone-800 hover:text-sky-600 font-semibold transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-sky-500" />
                <span>Admin Dashboard</span>
              </button>
              <button
                onClick={onLogout}
                className="text-stone-500 hover:text-red-600 text-xs font-semibold transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleNav('home')}
          className="cursor-pointer flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-full border-2 border-sky-500 flex items-center justify-center bg-sky-50 shadow group-hover:scale-105 transition-transform">
            <span className="font-serif text-sky-600 font-bold text-xl tracking-tighter">A</span>
          </div>
          <div>
            <h1 className="font-serif tracking-widest text-lg md:text-xl font-bold uppercase text-stone-900">
              {settings?.company_name || 'Aurelia'}
            </h1>
            <p className="text-[9px] tracking-[0.25em] text-sky-600 uppercase font-sans font-bold">
              Residences & Estates
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-sm tracking-wider uppercase transition-colors relative py-1 font-bold ${
                currentPage === link.id
                  ? 'text-sky-600'
                  : 'text-stone-700 hover:text-sky-600'
              }`}
            >
              {link.name}
              {currentPage === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-sky-500" />
              )}
            </button>
          ))}
        </nav>

        {/* Actions (Wishlist & Mobile Toggle) */}
        <div className="flex items-center gap-4">
          <button
            onClick={openWishlist}
            className="relative p-2.5 rounded-full bg-stone-100 border border-stone-200 hover:border-sky-500 text-stone-700 hover:text-sky-600 transition-all shadow-sm"
            title="Saved Properties"
          >
            <Heart className="w-5 h-5 text-sky-500" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-sky-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-stone-100 border border-stone-200 text-stone-700 hover:text-sky-600 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-6 py-6 space-y-4 animate-fadeIn shadow-lg">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`flex items-center justify-between text-left py-2 px-3 rounded-lg text-sm tracking-wider uppercase font-bold transition-colors ${
                  currentPage === link.id
                    ? 'bg-sky-50 text-sky-600'
                    : 'text-stone-700 hover:bg-stone-50 hover:text-sky-600'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </button>
            ))}
          </div>

          {adminUser && (
            <div className="pt-4 border-t border-stone-200 flex flex-col gap-3">
              <button
                onClick={() => handleNav('admin')}
                className="w-full py-3 bg-sky-500 text-white font-bold rounded-lg text-sm flex items-center justify-center gap-2 shadow"
              >
                <Shield className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
