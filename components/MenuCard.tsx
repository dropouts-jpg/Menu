import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, onAddToCart }) => {
  return (
    <div className="group relative bg-dark-800 rounded-xl overflow-hidden shadow-lg border border-zinc-800 hover:border-gold-500/50 transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-80" />
        
        {/* Price Tag */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-700">
          <span className="text-gold-400 font-serif font-bold">${item.price}</span>
        </div>

        {/* Popular Badge */}
        {item.popular && (
          <div className="absolute top-4 left-4 bg-gold-500 text-black text-xs font-bold px-2 py-1 rounded shadow-lg uppercase tracking-wider">
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif text-white group-hover:text-gold-400 transition-colors">
            {item.name}
          </h3>
        </div>
        
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 h-10">
          {item.description}
        </p>

        <div className="flex justify-between items-end">
          <div className="flex gap-2 flex-wrap">
            {item.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-wide text-zinc-500 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                {tag}
              </span>
            ))}
          </div>

          <button 
            onClick={() => onAddToCart(item)}
            className="rounded-full w-8 h-8 flex items-center justify-center bg-zinc-800 text-gold-400 hover:bg-gold-500 hover:text-black transition-all"
            aria-label={`Add ${item.name} to cart`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};