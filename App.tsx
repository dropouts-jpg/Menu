import React, { useState, useMemo } from 'react';
import { Category, MenuItem, CartItem } from './types';
import { MENU_ITEMS, APP_NAME } from './constants';
import { MenuCard } from './components/MenuCard';
import { AIChat } from './components/AIChat';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-gold-500 selection:text-black">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-black font-serif font-bold text-xl">
                 L
               </div>
               <span className="text-2xl font-serif tracking-tight text-white">{APP_NAME}</span>
            </div>
            
            <div className="flex items-center gap-4">
               <button 
                 onClick={() => setIsCartOpen(true)}
                 className="relative p-2 text-zinc-400 hover:text-white transition-colors"
               >
                 <span className="sr-only">Cart</span>
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                 </svg>
                 {cart.length > 0 && (
                   <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-gold-500 rounded-full">
                     {cart.reduce((a, b) => a + b.quantity, 0)}
                   </span>
                 )}
               </button>
            </div>
          </div>
        </div>

        {/* Category Filter Scroll */}
        <div className="border-t border-zinc-800">
           <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
             <div className="flex space-x-8 py-4 min-w-max">
               {['All', ...Object.values(Category)].map((cat) => (
                 <button
                   key={cat}
                   onClick={() => setActiveCategory(cat as Category | 'All')}
                   className={`text-sm tracking-widest uppercase font-medium transition-colors relative pb-1 ${
                     activeCategory === cat 
                       ? 'text-gold-400' 
                       : 'text-zinc-500 hover:text-zinc-300'
                   }`}
                 >
                   {cat}
                   {activeCategory === cat && (
                     <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                   )}
                 </button>
               ))}
             </div>
           </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
        
        {/* Hero Section (Only shows on 'All') */}
        {activeCategory === 'All' && (
          <div className="mb-12 relative rounded-3xl overflow-hidden h-64 md:h-80 lg:h-96 group">
             <img 
               src="https://picsum.photos/seed/restaurant_ambiance/1600/900" 
               alt="Ambiance" 
               className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
             <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-2xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">
                  Taste the <span className="text-gold-400 italic">Extraordinary</span>
                </h1>
                <p className="text-zinc-300 text-lg md:text-xl font-light">
                  Experience a culinary journey powered by tradition and innovation.
                </p>
             </div>
          </div>
        )}

        {/* Section Title */}
        <div className="mb-8 flex items-baseline justify-between">
           <h2 className="text-3xl font-serif text-white">{activeCategory === 'All' ? 'Full Menu' : activeCategory}</h2>
           <span className="text-zinc-500 text-sm">{filteredItems.length} items</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
        
        {filteredItems.length === 0 && (
           <div className="text-center py-20 text-zinc-500">
             <p>No items found in this category.</p>
           </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setIsCartOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-zinc-900 border-l border-zinc-800 shadow-2xl flex flex-col transform transition-transform duration-300">
             <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-black/20">
               <h2 className="text-xl font-serif text-gold-400">Your Selection</h2>
               <button onClick={() => setIsCartOpen(false)} className="text-zinc-500 hover:text-white">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-6 space-y-6">
               {cart.length === 0 ? (
                 <div className="flex flex-col items-center justify-center h-full text-zinc-500 gap-4">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 opacity-50">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                   </svg>
                   <p>Your plate is empty.</p>
                 </div>
               ) : (
                 cart.map(item => (
                   <div key={item.id} className="flex gap-4">
                     <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-zinc-800" />
                     <div className="flex-1">
                       <h4 className="text-white font-medium mb-1">{item.name}</h4>
                       <p className="text-zinc-500 text-sm mb-2">${item.price} x {item.quantity}</p>
                       <div className="flex items-center gap-2">
                         <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-400 hover:text-red-300 hover:underline">Remove</button>
                       </div>
                     </div>
                     <div className="text-right">
                       <p className="text-gold-400 font-bold">${item.price * item.quantity}</p>
                     </div>
                   </div>
                 ))
               )}
             </div>

             <div className="p-6 border-t border-zinc-800 bg-black/20">
               <div className="flex justify-between items-center mb-6">
                 <span className="text-zinc-400">Subtotal</span>
                 <span className="text-2xl font-serif text-white">${cartTotal}</span>
               </div>
               <button className="w-full bg-gold-500 text-black font-bold py-4 rounded-xl hover:bg-gold-400 transition-colors shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                 Place Order
               </button>
             </div>
          </div>
        </>
      )}

      <AIChat />
    </div>
  );
};

export default App;