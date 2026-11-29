import React, { useState } from 'react';
import { Bed, Bath, Maximize, MapPin, CheckCircle, Phone, Mail, MessageSquare, Share2, Heart, ArrowLeft, Video, ShieldCheck, Compass } from 'lucide-react';
import { Property } from '../types';
import { PropertyCard, formatINR } from '../components/PropertyCard';

interface PropertyDetailsPageProps {
  property: Property;
  onBack: () => void;
  allProperties: Property[];
  onSelectProperty: (property: Property) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const PropertyDetailsPage: React.FC<PropertyDetailsPageProps> = ({
  property,
  onBack,
  allProperties,
  onSelectProperty,
  favorites,
  onToggleFavorite,
}) => {
  const [activeImage, setActiveImage] = useState(property.images?.[0] || '');
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquiryPhone, setEnquiryPhone] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState(`I am interested in scheduling a private viewing for ${property.title}.`);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const isFav = favorites.includes(property.id);

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id: property.id,
          name: enquiryName,
          email: enquiryEmail,
          phone: enquiryPhone,
          subject: `Enquiry for ${property.title}`,
          message: enquiryMessage,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit enquiry');
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const similarProperties = allProperties
    .filter((p) => p.id !== property.id && (p.category === property.category || p.location === property.location))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 bg-white text-stone-900">
      {/* Top Navigation Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-stone-700 hover:text-sky-600 text-sm font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Listings</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onToggleFavorite(property.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
              isFav
                ? 'bg-sky-500 border-sky-500 text-white'
                : 'bg-stone-50 border-stone-300 text-stone-700 hover:border-sky-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
            <span>{isFav ? 'Saved in Portfolio' : 'Save Property'}</span>
          </button>
        </div>
      </div>

      {/* Title and Price Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-stone-200 pb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              property.property_type === 'Buy' ? 'bg-sky-500 text-white shadow' : 'bg-stone-100 text-sky-600 border border-sky-300'
            }`}>
              For {property.property_type}
            </span>
            <span className="text-xs text-stone-700 bg-stone-100 px-3 py-1 rounded-full border border-stone-200 font-semibold">
              {property.category}
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 px-3 py-1 rounded-full">
              {property.status}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-stone-600 font-medium">
            <MapPin className="w-4 h-4 text-sky-500" />
            <span>{property.address}</span>
          </div>
        </div>

        <div className="lg:text-right">
          <span className="text-xs text-stone-500 uppercase tracking-widest block font-bold">Valuation Price</span>
          <span className="font-serif text-3xl sm:text-4xl font-bold text-sky-600">
            {formatINR(property.price, property.property_type)}
          </span>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="space-y-4">
        <div className="relative h-[450px] sm:h-[600px] rounded-2xl overflow-hidden border border-stone-200 shadow-xl bg-stone-100">
          <img
            src={activeImage || property.images?.[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        {property.images && property.images.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
            {property.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`h-24 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                  activeImage === img ? 'border-sky-500 scale-105 shadow-md' : 'border-stone-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content Grid & Enquiry Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left 2 Cols: Details, Specs, Video, Amenities */}
        <div className="lg:col-span-2 space-y-10">
          {/* Key Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-stone-50 border border-stone-200 rounded-2xl shadow-sm">
            <div className="space-y-1">
              <span className="text-xs text-stone-500 uppercase tracking-wider block font-bold">Bedrooms</span>
              <div className="flex items-center gap-2 font-serif text-xl font-bold text-stone-900">
                <Bed className="w-5 h-5 text-sky-500" />
                <span>{property.bedrooms} Suites</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-stone-500 uppercase tracking-wider block font-bold">Bathrooms</span>
              <div className="flex items-center gap-2 font-serif text-xl font-bold text-stone-900">
                <Bath className="w-5 h-5 text-sky-500" />
                <span>{property.bathrooms} Baths</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-stone-500 uppercase tracking-wider block font-bold">Built-up Area</span>
              <div className="flex items-center gap-2 font-serif text-xl font-bold text-stone-900">
                <Maximize className="w-5 h-5 text-sky-500" />
                <span>{property.built_up_area?.toLocaleString()} sqft</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-stone-500 uppercase tracking-wider block font-bold">Land Area</span>
              <div className="flex items-center gap-2 font-serif text-xl font-bold text-stone-900">
                <Compass className="w-5 h-5 text-sky-500" />
                <span>{property.land_area ? `${property.land_area?.toLocaleString()} sqft` : 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900">Property Description</h2>
            <p className="text-stone-700 leading-relaxed font-light text-base sm:text-lg">
              {property.description}
            </p>
          </div>

          {/* Property Video Tour */}
          {property.video_url && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
                <Video className="w-6 h-6 text-sky-500" />
                <span>Property Video Tour</span>
              </h2>
              <div className="aspect-video rounded-2xl overflow-hidden border border-stone-200 shadow-xl bg-stone-900">
                <iframe
                  src={property.video_url.includes('youtube.com/embed') ? property.video_url : 'https://www.youtube.com/embed/dQw4w9WgXcQ'}
                  title="Property Video Tour"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Amenities & Facilities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-stone-900">Amenities & Facilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-xl shadow-sm">
                    <CheckCircle className="w-4 h-4 text-sky-500 shrink-0" />
                    <span className="text-sm text-stone-800 font-semibold">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Agent Card & Enquiry Form */}
        <div className="space-y-8">
          {/* Agent Card */}
          <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-sky-400 overflow-hidden shadow">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
                  alt={property.agent_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] text-sky-600 uppercase tracking-widest font-bold">Exclusive Advisor</span>
                <h3 className="font-serif font-bold text-lg text-stone-900">{property.agent_name || 'Vikramaditya Rao'}</h3>
                <p className="text-xs text-stone-600">Senior Managing Director</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-200 text-xs">
              <a
                href={`tel:${property.agent_phone || '+919820011223'}`}
                className="flex items-center gap-3 p-3 bg-white border border-stone-200 rounded-lg text-stone-800 hover:border-sky-500 transition-colors font-semibold shadow-sm"
              >
                <Phone className="w-4 h-4 text-sky-500" />
                <span>{property.agent_phone || '+91 98200 11223'}</span>
              </a>
              <a
                href={`mailto:${property.agent_email || 'vikram@aurelia-estates.in'}`}
                className="flex items-center gap-3 p-3 bg-white border border-stone-200 rounded-lg text-stone-800 hover:border-sky-500 transition-colors font-semibold shadow-sm"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>{property.agent_email || 'vikram@aurelia-estates.in'}</span>
              </a>
              <a
                href={`https://wa.me/919820011223?text=Hello,%20I%20am%20inquiring%20about%20${encodeURIComponent(property.title)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-800 hover:bg-emerald-100 transition-colors font-bold shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Connect via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 shadow-xl">
            <h3 className="font-serif text-xl font-bold text-stone-900">Schedule Private Viewing</h3>

            {success ? (
              <div className="p-4 bg-white border border-sky-400 rounded-xl text-center space-y-2 shadow">
                <CheckCircle className="w-8 h-8 text-sky-500 mx-auto" />
                <h4 className="font-serif font-bold text-stone-900">Enquiry Dispatched</h4>
                <p className="text-xs text-stone-600 font-light">Your advisor will contact you within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="space-y-4">
                {error && <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg font-semibold">{error}</div>}

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="email@domain.com"
                    value={enquiryEmail}
                    onChange={(e) => setEnquiryEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={enquiryPhone}
                    onChange={(e) => setEnquiryPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Message</label>
                  <textarea
                    rows={3}
                    value={enquiryMessage}
                    onChange={(e) => setEnquiryMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors disabled:opacity-50 shadow"
                >
                  {submitting ? 'Transmitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <div className="space-y-8 pt-12 border-t border-stone-200">
          <h2 className="font-serif text-3xl font-bold text-stone-900">Similar Exclusive Estates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProperties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                onSelect={onSelectProperty}
                isFavorite={favorites.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
