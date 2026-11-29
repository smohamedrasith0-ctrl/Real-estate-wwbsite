import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, Award, Globe, Users, Building, MapPin, Star, CheckCircle } from 'lucide-react';
import { Property, Settings, Testimonial } from '../types';
import { PropertyCard } from '../components/PropertyCard';

interface HomeProps {
  settings: Settings;
  properties: Property[];
  testimonials: Testimonial[];
  onSelectProperty: (property: Property) => void;
  onSearchSubmit: (filters: any) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  setCurrentPage: (page: string) => void;
  openEnquiryModal: () => void;
}

export const Home: React.FC<HomeProps> = ({
  settings,
  properties,
  testimonials,
  onSelectProperty,
  onSearchSubmit,
  favorites,
  onToggleFavorite,
  setCurrentPage,
  openEnquiryModal,
}) => {
  const [propertyType, setPropertyType] = useState('All');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      type: propertyType,
      category,
      location,
      maxPrice,
    });
  };

  const featuredProperties = properties.filter((p) => p.is_featured).slice(0, 6);

  const categories = [
    { name: 'Villas', count: properties.filter(p => p.category === 'Villa').length, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800' },
    { name: 'Penthouses', count: properties.filter(p => p.category === 'Apartment').length, image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800' },
    { name: 'Waterfront', count: properties.filter(p => p.description.toLowerCase().includes('waterfront') || p.description.toLowerCase().includes('beach')).length, image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=800' },
    { name: 'Commercial', count: properties.filter(p => p.category === 'Office').length, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
  ];

  const locations = Array.from(new Set(properties.map(p => p.location)));

  return (
    <div className="space-y-24 pb-20 bg-white text-stone-900">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={settings?.hero_image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000'}
            alt="Luxury Real Estate"
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 pt-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-sky-400 text-sky-300 text-xs uppercase tracking-[0.25em] backdrop-blur font-bold">
            <Award className="w-4 h-4 text-sky-400" />
            <span>Global Luxury Real Estate Advisory</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            {settings?.hero_headline || 'Discover Extraordinary Luxury Living'}
          </h1>

          <p className="text-base sm:text-lg text-stone-200 max-w-2xl mx-auto font-light leading-relaxed">
            {settings?.hero_description || 'Representing the world’s most prestigious residential and commercial estates with unparalleled elegance, discretion, and expertise.'}
          </p>

          {/* Search Box */}
          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-stone-200 shadow-2xl max-w-4xl mx-auto text-left">
            <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Transaction Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-sm focus:outline-none focus:border-sky-500 font-semibold"
                >
                  <option value="All">Buy & Rent</option>
                  <option value="Buy">For Buy</option>
                  <option value="Rent">For Rent</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Property Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-sm focus:outline-none focus:border-sky-500 font-semibold"
                >
                  <option value="All">All Categories</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment / Penthouse</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Office">Commercial Office</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Prime Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-sm focus:outline-none focus:border-sky-500 font-semibold"
                >
                  <option value="All">All Global Locations</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Estates</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-stone-50 border border-stone-200 text-center shadow-lg">
          <div className="space-y-1 border-r border-stone-200 last:border-0">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-sky-600">{settings?.stat_volume || '$4.8B+'}</span>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold">Total Volume Sold</p>
          </div>
          <div className="space-y-1 border-r border-stone-200 last:border-0">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-sky-600">{settings?.stat_estates || '1,450+'}</span>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold">Exclusive Estates</p>
          </div>
          <div className="space-y-1 border-r border-stone-200 last:border-0">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-sky-600">{settings?.stat_satisfaction || '99.4%'}</span>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold">Client Satisfaction</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-sky-600">{settings?.stat_years || '15+'}</span>
            <p className="text-xs uppercase tracking-widest text-stone-600 font-bold">Years of Excellence</p>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Exquisite Portfolio</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">Featured Trophy Properties</h2>
          </div>
          <button
            onClick={() => { setCurrentPage('properties'); window.scrollTo(0,0); }}
            className="flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-bold tracking-wider uppercase transition-colors"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Property Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Architectural Diversity</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Explore Property Categories</h2>
          <p className="text-sm text-stone-600 font-light">From coastal sanctuaries to sky-high penthouses and prime commercial towers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSearchSubmit({ category: cat.name });
                setCurrentPage('properties');
                window.scrollTo(0,0);
              }}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border border-stone-200 shadow-lg"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <span className="text-xs text-sky-300 uppercase tracking-wider font-bold">{cat.count} Available Estates</span>
                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Company Preview */}
      <section className="bg-stone-50 border-t border-b border-stone-200 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">The Aurelia Standard</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              Uncompromising Discretion & Elite Advisory
            </h2>
            <p className="text-stone-700 leading-relaxed font-light">
              {settings?.about_intro || 'Aurelia Residences & Estates is a premier global luxury real estate firm specializing in exceptional architectural properties, iconic penthouses, and high-yield commercial investments.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-stone-900">Off-Market Access</h4>
                  <p className="text-xs text-stone-600 mt-1">Private transactions for high-profile clients.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-stone-900">Global Network</h4>
                  <p className="text-xs text-stone-600 mt-1">Offices in Beverly Hills, London, Paris, and Dubai.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button
                onClick={() => { setCurrentPage('about'); window.scrollTo(0,0); }}
                className="px-6 py-3 bg-white border border-stone-300 hover:border-sky-500 text-stone-800 rounded-lg text-sm font-bold uppercase tracking-wider transition-all shadow-sm"
              >
                Learn Our Heritage
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-stone-200 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury Interior"
                className="w-full h-[450px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white border border-sky-300 p-6 rounded-2xl shadow-2xl hidden sm:block max-w-xs">
              <span className="font-serif text-3xl font-bold text-sky-600 block">100%</span>
              <span className="text-xs text-stone-700 uppercase tracking-wider block mt-1 font-bold">Confidentiality & Fiduciary Care</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Testimonials</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Voices of Our Distinguished Clients</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="p-8 rounded-2xl bg-stone-50 border border-stone-200 space-y-6 flex flex-col justify-between shadow-lg">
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
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-sky-300 p-8 sm:p-16 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 shadow-2xl text-center space-y-6 text-white">
          <span className="text-xs font-bold text-sky-400 tracking-[0.25em] uppercase">Begin Your Journey</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold max-w-2xl mx-auto">
            Ready to Acquire or Sell an Exceptional Estate?
          </h2>
          <p className="text-stone-300 max-w-xl mx-auto text-sm font-light">
            Contact our private client advisory team for a confidential discussion regarding your real estate portfolio.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={openEnquiryModal}
              className="px-8 py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm rounded-xl transition-colors shadow-xl"
            >
              Request Private Consultation
            </button>
            <button
              onClick={() => { setCurrentPage('contact'); window.scrollTo(0,0); }}
              className="px-8 py-4 bg-stone-800 border border-stone-600 hover:border-sky-400 text-white font-bold text-sm rounded-xl transition-all"
            >
              Contact Headquarters
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
