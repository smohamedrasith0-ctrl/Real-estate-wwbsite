import React from 'react';
import { Heart, Bed, Bath, Maximize, MapPin, ArrowRight } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
}

export const formatINR = (price: number, type?: string) => {
  if (!price && price !== 0) return '₹0';
  let formatted = '';
  if (price >= 10000000) {
    const cr = price / 10000000;
    formatted = `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  } else if (price >= 100000) {
    const lakh = price / 100000;
    formatted = `₹${lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(1)} Lakhs`;
  } else {
    formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  }
  return type === 'Rent' ? `${formatted} / mo` : formatted;
};

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div className="group bg-white border border-stone-200 rounded-xl overflow-hidden shadow-lg hover:border-sky-400 hover:shadow-2xl transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-stone-100 cursor-pointer" onClick={() => onSelect(property)}>
        <img
          src={property.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            property.property_type === 'Buy' ? 'bg-sky-500 text-white shadow' : 'bg-white text-sky-600 border border-sky-300'
          }`}>
            For {property.property_type}
          </span>
          {property.is_featured && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-stone-900 text-white shadow">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all shadow ${
            isFavorite
              ? 'bg-sky-500 text-white scale-110'
              : 'bg-white/80 text-stone-700 hover:text-sky-600 hover:bg-white'
          }`}
          title={isFavorite ? 'Remove from Saved' : 'Save Property'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
        </button>

        {/* Status Badge Bottom Left of Image */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs font-bold text-stone-900 bg-white/90 backdrop-blur px-3 py-1 rounded-lg border border-stone-200">
            {property.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-sky-600 font-bold tracking-wider uppercase">
            <MapPin className="w-3.5 h-3.5" />
            <span>{property.location}</span>
          </div>

          <h3
            onClick={() => onSelect(property)}
            className="font-serif text-xl font-bold text-stone-900 hover:text-sky-600 cursor-pointer transition-colors line-clamp-1"
          >
            {property.title}
          </h3>

          <p className="text-sm text-stone-600 line-clamp-2 font-light">
            {property.description}
          </p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-stone-200 text-xs font-semibold text-stone-700">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-sky-500" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-sky-500" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4 text-sky-500" />
            <span>{property.built_up_area?.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Footer: Price & Details button */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-xs text-stone-500 uppercase tracking-wider block font-semibold">Price</span>
            <span className="font-serif text-lg md:text-xl font-bold text-sky-600">
              {formatINR(property.price, property.property_type)}
            </span>
          </div>

          <button
            onClick={() => onSelect(property)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-stone-100 border border-stone-300 hover:border-sky-500 hover:bg-sky-500 hover:text-white text-stone-800 text-xs font-bold tracking-wider uppercase transition-all group/btn shadow-sm"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
