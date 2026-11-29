import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamPageProps {
  team: TeamMember[];
}

export const TeamPage: React.FC<TeamPageProps> = ({ team }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 bg-white text-stone-900">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Executive Leadership</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900">Our Expert Advisory Team</h1>
        <p className="text-stone-700 text-base sm:text-lg font-light leading-relaxed">
          Industry-leading experts with decades of combined experience in luxury residential and commercial real estate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {team.map((member) => (
          <div key={member.id} className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between">
            <div>
              <img src={member.photo_url} alt={member.name} className="w-full h-80 object-cover" />
              <div className="p-6 space-y-2">
                <span className="text-[10px] text-sky-600 uppercase tracking-wider font-bold">{member.role}</span>
                <h3 className="font-serif font-bold text-xl text-stone-900">{member.name}</h3>
                <p className="text-xs text-stone-600 font-light leading-relaxed">{member.bio}</p>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2 text-xs font-semibold">
              <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-stone-800 hover:text-sky-600 transition-colors">
                <Phone className="w-3.5 h-3.5 text-sky-500" />
                <span>{member.phone}</span>
              </a>
              <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-stone-800 hover:text-sky-600 transition-colors">
                <Mail className="w-3.5 h-3.5 text-sky-500" />
                <span>{member.email}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
