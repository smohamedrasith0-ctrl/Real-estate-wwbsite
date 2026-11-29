import React from 'react';
import { X, Trash2, ArrowRight, Heart } from 'lucide-react';
import { Property } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favoriteProperties: Property[];
  onRemoveFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  favoriteProperties,
  onRemoveFavorite,
  onSelectProperty,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-stone-200 text-stone-900 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200 bg-stone-50">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-sky-500 fill-sky-500" />
              <h3 className="font-serif text-lg font-bold">Saved Portfolio ({favoriteProperties.length})</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-stone-100 border border-stone-200 hover:border-sky-500 text-stone-500 hover:text-stone-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {favoriteProperties.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center mx-auto text-stone-400">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-xl font-bold text-stone-800">Your portfolio is empty</h4>
                <p className="text-sm text-stone-500 max-w-xs mx-auto font-light">
                  Click the heart icon on any luxury property to bookmark it for your private collection.
                </p>
              </div>
            ) : (
              favoriteProperties.map((property) => (
                <div
                  key={property.id}
                  className="flex gap-4 p-3 bg-stone-50 border border-stone-200 rounded-xl hover:border-sky-400 transition-all group shadow-sm"
                >
                  <img
                    src={property.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300'}
                    alt={property.title}
                    className="w-24 h-24 object-cover rounded-lg cursor-pointer shrink-0"
                    onClick={() => {
                      onSelectProperty(property);
                      onClose();
                    }}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-sky-600 uppercase tracking-wider block font-bold">
                        {property.location}
                      </span>
                      <h4
                        onClick={() => {
                          onSelectProperty(property);
                          onClose();
                        }}
                        className="font-serif font-bold text-sm text-stone-900 truncate hover:text-sky-600 cursor-pointer"
                      >
                        {property.title}
                      </h4>
                      <p className="font-serif text-sm font-bold text-sky-600 mt-0.5">
                        ${property.price?.toLocaleString()}
                        {property.property_type === 'Rent' && ' / mo'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-200">
                      <button
                        onClick={() => {
                          onSelectProperty(property);
                          onClose();
                        }}
                        className="flex items-center gap-1 text-xs text-stone-700 hover:text-sky-600 font-semibold transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveFavorite(property.id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition-colors"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {favoriteProperties.length > 0 && (
            <div className="p-6 border-t border-stone-200 bg-stone-50">
              <button
                onClick={() => {
                  onClose();
                }}
                className="w-full py-3.5 bg-sky-500 text-white font-bold rounded-lg text-sm hover:bg-sky-600 transition-colors flex items-center justify-center gap-2 shadow"
              >
                <span>Inquire About Saved Properties</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
