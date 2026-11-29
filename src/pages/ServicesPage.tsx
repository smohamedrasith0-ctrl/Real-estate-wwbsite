import React from 'react';
import { Building, Home, TrendingUp, ShieldCheck, Compass, Briefcase, Key, ArrowRight } from 'lucide-react';

interface ServicesPageProps {
  setCurrentPage: (page: string) => void;
  openEnquiryModal: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ setCurrentPage, openEnquiryModal }) => {
  const services = [
    {
      title: 'Residential Property Sales',
      description: 'Expert representation for buyers and sellers of trophy residential estates, historic townhouses, and private beachfront compounds.',
      icon: <Home className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Commercial Property Sales',
      description: 'Strategic advisory for prime commercial office towers, luxury retail spaces, and institutional hospitality assets across global financial centers.',
      icon: <Building className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Property Rentals & Leasing',
      description: 'Curated leasing services for discerning executives, diplomats, and families seeking temporary or long-term luxury residences.',
      icon: <Key className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Land & Plot Acquisitions',
      description: 'Identifying and securing prime development land, island parcels, and architectural build sites with complete zoning and title due diligence.',
      icon: <Compass className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Elite Property Management',
      description: 'Comprehensive white-glove asset management, maintenance oversight, security coordination, and staff placement for absentee owners.',
      icon: <ShieldCheck className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Real Estate Consultation',
      description: 'Bespoke market research, valuation appraisals, portfolio diversification strategies, and tax structuring assistance.',
      icon: <Briefcase className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Property Investment Assistance',
      description: 'Identifying high-yielding capital growth opportunities, distressed luxury assets, and syndicated real estate syndications.',
      icon: <TrendingUp className="w-8 h-8 text-sky-500" />
    },
    {
      title: 'Buying & Selling Guidance',
      description: 'End-to-end fiduciary representation, contract negotiation, escrow coordination, and closing support with absolute confidentiality.',
      icon: <Home className="w-8 h-8 text-sky-500" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 bg-white text-stone-900">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-sky-600 tracking-[0.25em] uppercase">Private Advisory</span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-900">Our Comprehensive Services</h1>
        <p className="text-stone-700 text-base sm:text-lg font-light leading-relaxed">
          Tailored real estate advisory services delivered with unmatched discretion, analytical depth, and fiduciary integrity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 flex flex-col justify-between shadow-lg hover:border-sky-400 transition-all">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-xl bg-white border border-stone-200 flex items-center justify-center shadow-sm">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">{service.title}</h3>
              <p className="text-sm text-stone-600 font-light leading-relaxed">{service.description}</p>
            </div>
            <button
              onClick={openEnquiryModal}
              className="flex items-center gap-2 text-xs font-bold text-sky-600 hover:text-sky-700 uppercase tracking-wider pt-4 border-t border-stone-200"
            >
              <span>Inquire Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
