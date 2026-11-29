import React from 'react';
import { Award, ShieldCheck, Globe, Users, CheckCircle } from 'lucide-react';
import { TeamMember, Settings } from '../types';

interface AboutPageProps {
  settings: Settings;
  team: TeamMember[];
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, team }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24 bg-white text-stone-900">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Our Heritage & Prestige</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900">
          Redefining Global Luxury Real Estate
        </h1>
        <p className="text-stone-700 text-base sm:text-lg font-light leading-relaxed">
          {settings?.about_intro || 'Aurelia Residences & Estates is a premier global luxury real estate firm specializing in exceptional architectural properties, iconic penthouses, and high-yield commercial investments.'}
        </p>
      </div>

      {/* History Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Company History</span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">A Decade of Trophy Transactions</h2>
          <p className="text-stone-700 leading-relaxed font-light">
            {settings?.about_history || 'Founded in 2012 by a syndicate of luxury property advisors, Aurelia has grown into an international powerhouse with transactions exceeding $4 Billion across prime global capitals.'}
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl shadow-sm">
              <span className="font-serif text-3xl font-bold text-sky-600 block">$4.8B+</span>
              <span className="text-xs text-stone-600 uppercase tracking-wider block mt-1 font-bold">Total Volume</span>
            </div>
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl shadow-sm">
              <span className="font-serif text-3xl font-bold text-sky-600 block">1,450+</span>
              <span className="text-xs text-stone-600 uppercase tracking-wider block mt-1 font-bold">Estates Sold</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-2xl bg-stone-100">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000"
            alt="Luxury Office"
            className="w-full h-[400px] object-cover"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-4 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-white border border-sky-300 flex items-center justify-center text-sky-600 shadow-sm">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-900">Our Mission</h3>
          <p className="text-stone-700 font-light leading-relaxed">
            {settings?.mission || 'To deliver uncompromising excellence, curated exclusivity, and elite representation to elite buyers and sellers worldwide.'}
          </p>
        </div>

        <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-4 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-white border border-sky-300 flex items-center justify-center text-sky-600 shadow-sm">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-stone-900">Our Vision</h3>
          <p className="text-stone-700 font-light leading-relaxed">
            {settings?.vision || 'To redefine luxury real estate advisory through bespoke technology, utmost discretion, and timeless integrity.'}
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Core Values</span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">The Principles That Guide Us</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-3 shadow-sm">
            <ShieldCheck className="w-8 h-8 text-sky-500" />
            <h4 className="font-serif font-bold text-lg text-stone-900">Absolute Discretion</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-light">We protect client privacy with rigorous non-disclosure protocols and secure off-market negotiations.</p>
          </div>
          <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-3 shadow-sm">
            <Award className="w-8 h-8 text-sky-500" />
            <h4 className="font-serif font-bold text-lg text-stone-900">Uncompromising Quality</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-light">Every property in our portfolio represents the absolute pinnacle of architectural craftsmanship and design.</p>
          </div>
          <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-3 shadow-sm">
            <Users className="w-8 h-8 text-sky-500" />
            <h4 className="font-serif font-bold text-lg text-stone-900">Fiduciary Excellence</h4>
            <p className="text-xs text-stone-600 leading-relaxed font-light">We act strictly in our clients' financial and personal best interests with complete transparency.</p>
          </div>
        </div>
      </div>

      {/* Leadership Team Preview */}
      <div className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Leadership</span>
          <h2 className="font-serif text-3xl font-bold text-stone-900">Meet Our Managing Directors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-xl">
              <img src={member.photo_url} alt={member.name} className="w-full h-80 object-cover" />
              <div className="p-6 space-y-2">
                <span className="text-[10px] text-sky-600 uppercase tracking-wider font-bold">{member.role}</span>
                <h3 className="font-serif font-bold text-xl text-stone-900">{member.name}</h3>
                <p className="text-xs text-stone-600 font-light leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
