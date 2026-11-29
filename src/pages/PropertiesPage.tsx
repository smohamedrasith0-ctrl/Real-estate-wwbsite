import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, RefreshCw, X } from 'lucide-react';
import { Property } from '../types';
import { PropertyCard } from '../components/PropertyCard';

interface PropertiesPageProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  initialFilters?: any;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  properties,
  onSelectProperty,
  favorites,
  onToggleFavorite,
  initialFilters,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState(initialFilters?.type || 'All');
  const [category, setCategory] = useState(initialFilters?.category || 'All');
  const [location, setLocation] = useState(initialFilters?.location || 'All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || '');
  const [bedrooms, setBedrooms] = useState('Any');
  const [bathrooms, setBathrooms] = useState('Any');
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const locations = Array.from(new Set(properties.map((p) => p.location)));

  const filtered = properties.filter((p) => {
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()) && !p.location.toLowerCase().includes(searchQuery.toLowerCase()) && !p.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (propertyType !== 'All' && p.property_type !== propertyType) return false;
    if (category !== 'All' && p.category !== category) return false;
    if (location !== 'All' && p.location !== location) return false;
    if (minPrice && p.price < Number(minPrice)) return false;
    if (maxPrice && p.price > Number(maxPrice)) return false;
    if (bedrooms !== 'Any' && p.bedrooms < Number(bedrooms)) return false;
    if (bathrooms !== 'Any' && p.bathrooms < Number(bathrooms)) return false;
    if (status !== 'All' && p.status !== status) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setPropertyType('All');
    setCategory('All');
    setLocation('All');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('Any');
    setBathrooms('Any');
    setStatus('All');
    setSortBy('newest');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-white text-stone-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-8">
        <div>
          <span className="text-xs font-bold text-sky-600 tracking-[0.2em] uppercase">Global Portfolio</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">Exclusive Property Listings</h1>
          <p className="text-stone-600 text-sm mt-1 font-light">Showing {sorted.length} luxury residences matching your criteria.</p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setFilterDrawerOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-stone-100 border border-stone-300 text-stone-800 rounded-lg text-xs font-bold uppercase shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-sky-500" />
            <span>Advanced Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-600 uppercase tracking-wider hidden sm:inline font-bold">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
            >
              <option value="newest">Newest Additions</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters (Desktop) */}
        <div className="hidden lg:block space-y-6 p-6 bg-stone-50 border border-stone-200 rounded-2xl h-fit sticky top-28 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-stone-200">
            <h3 className="font-serif font-bold text-lg text-stone-900">Refine Search</h3>
            <button
              onClick={resetFilters}
              className="text-xs text-sky-600 hover:underline font-bold flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Search Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Title, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs focus:outline-none focus:border-sky-500 font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Transaction</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="All">All Types</option>
                <option value="Buy">For Buy</option>
                <option value="Rent">For Rent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="All">All Categories</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Independent House">Independent House</option>
                <option value="Plot">Plot / Land</option>
                <option value="Office">Commercial Office</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="All">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">Min Price ($)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">Max Price ($)</label>
                <input
                  type="number"
                  placeholder="Any"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">Bedrooms</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                >
                  <option value="Any">Any</option>
                  <option value="3">3+ Beds</option>
                  <option value="5">5+ Beds</option>
                  <option value="8">8+ Beds</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">Bathrooms</label>
                <select
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
                >
                  <option value="Any">Any</option>
                  <option value="3">3+ Baths</option>
                  <option value="5">5+ Baths</option>
                  <option value="8">8+ Baths</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Availability Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="All">All Status</option>
                <option value="Active">Active Listing</option>
                <option value="Sold">Sold</option>
                <option value="Rented">Rented</option>
              </select>
            </div>
          </div>
        </div>

        {/* Property Grid */}
        <div className="lg:col-span-3">
          {sorted.length === 0 ? (
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white border border-stone-200 flex items-center justify-center mx-auto text-stone-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">No matching estates found</h3>
              <p className="text-sm text-stone-600 max-w-md mx-auto font-light">
                Try adjusting your price range, location filter, or search keywords to view available properties.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-sky-500 text-white font-bold text-xs rounded-lg uppercase tracking-wider shadow"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sorted.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={onSelectProperty}
                  isFavorite={favorites.includes(property.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filterDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-full max-w-md bg-white text-stone-900 h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <h3 className="font-serif font-bold text-lg">Advanced Filters</h3>
              <button
                onClick={() => setFilterDrawerOpen(false)}
                className="p-2 rounded-full bg-stone-100 border border-stone-200 text-stone-500 hover:text-stone-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filter Controls */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Search Keyword</label>
                <input
                  type="text"
                  placeholder="Title, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Transaction</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                >
                  <option value="All">All Types</option>
                  <option value="Buy">For Buy</option>
                  <option value="Rent">For Rent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                >
                  <option value="All">All Categories</option>
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Plot">Plot / Land</option>
                  <option value="Office">Commercial Office</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                >
                  <option value="All">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-3 bg-stone-100 border border-stone-300 text-stone-700 font-bold text-xs rounded-lg uppercase"
                >
                  Reset
                </button>
                <button
                  onClick={() => setFilterDrawerOpen(false)}
                  className="flex-1 py-3 bg-sky-500 text-white font-bold text-xs rounded-lg uppercase shadow"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
