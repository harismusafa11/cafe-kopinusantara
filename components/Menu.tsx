import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory, MenuItem } from '../types';
import { Star, X, Plus, Minus } from 'lucide-react';
import Reveal from './Reveal';
import { useCart } from '../context/CartContext';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [qty, setQty] = useState(1);
  
  const { addToCart } = useCart();

  const categories = ['All', ...Object.values(MenuCategory)];

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleOpenModal = (item: MenuItem) => {
    setSelectedItem(item);
    setQty(1); // Reset quantity
  };

  const handleAddToCart = () => {
    if (selectedItem) {
      addToCart(selectedItem, qty);
      setSelectedItem(null); // Close modal
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-crema relative">
      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <Reveal>
            <span className="text-terracotta uppercase tracking-[0.2em] text-sm font-semibold mb-2 block">Our Collections</span>
            <h2 className="font-serif text-5xl md:text-7xl text-espresso">Seasonal Menu</h2>
          </Reveal>
          
          <Reveal delay={200} className="w-full md:w-auto mt-8 md:mt-0">
            <div className="flex flex-wrap gap-2 md:gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full font-sans text-xs uppercase tracking-wider transition-all duration-300 border ${
                    activeCategory === cat
                      ? 'bg-espresso text-crema border-espresso'
                      : 'bg-transparent text-espresso/60 border-espresso/20 hover:border-espresso hover:text-espresso'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Minimalist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredItems.map((item, index) => (
            <Reveal key={item.id} effect="fade-up" delay={index * 50}>
              <div 
                className="group cursor-pointer"
                onClick={() => handleOpenModal(item)}
              >
                <div className="aspect-[3/4] overflow-hidden rounded-[2rem] mb-6 relative bg-white shadow-sm group-hover:shadow-2xl transition-all duration-500">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-95 group-hover:opacity-100"
                  />
                  {item.popular && (
                    <span className="absolute top-4 left-4 bg-gold text-espresso text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Bestseller
                    </span>
                  )}
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-espresso opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Plus size={20} />
                  </div>
                </div>
                
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-serif text-2xl text-espresso group-hover:text-terracotta transition-colors">{item.name}</h3>
                  <span className="font-sans font-medium text-lg text-espresso/80">
                    {item.price.toLocaleString('id-ID', { maximumSignificantDigits: 3 })}k
                  </span>
                </div>
                <p className="text-espresso/50 text-sm line-clamp-2 leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Elegant Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-espresso/90 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          ></div>
          <div className="relative bg-crema w-full max-w-5xl rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-zoom-in max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible">
             <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none"></div>
             
             <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-espresso hover:rotate-90 transition-all duration-300 shadow-lg"
            >
              <X size={24} />
            </button>

             <div className="w-full md:w-1/2 h-64 md:h-auto flex-shrink-0 relative">
                <img src={selectedItem.image} className="w-full h-full object-cover" alt={selectedItem.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
             </div>

             <div className="w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-center relative z-10 bg-crema">
                <span className="text-gold uppercase tracking-widest text-xs font-bold mb-2 md:mb-4">{selectedItem.category}</span>
                <h2 className="font-serif text-3xl md:text-5xl text-espresso mb-4 md:mb-6 leading-tight">{selectedItem.name}</h2>
                <p className="text-espresso/70 text-base md:text-lg leading-relaxed mb-6 md:mb-8">{selectedItem.description}</p>
                
                <div className="flex flex-row items-center gap-8 md:gap-12 border-t border-espresso/10 pt-6 md:pt-8 mb-6 md:mb-8">
                   <div>
                      <span className="block text-[10px] md:text-xs uppercase text-espresso/40 mb-1">Price</span>
                      <span className="text-2xl md:text-3xl font-serif text-espresso">Rp {selectedItem.price.toLocaleString('id-ID')}</span>
                   </div>
                   <div>
                      <span className="block text-[10px] md:text-xs uppercase text-espresso/40 mb-1">Rating</span>
                      <div className="flex items-center gap-2">
                         <Star className="fill-gold text-gold" size={20} />
                         <span className="text-lg md:text-xl font-medium">{selectedItem.rating}</span>
                      </div>
                   </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                   <div className="flex items-center border border-espresso/20 rounded-full p-1">
                      <button 
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-espresso hover:text-white rounded-full transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 md:w-12 text-center font-bold text-lg md:text-xl">{qty}</span>
                      <button 
                        onClick={() => setQty(qty + 1)}
                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-espresso hover:text-white rounded-full transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                   </div>
                   <span className="text-xs md:text-sm text-espresso/50">Quantity</span>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className="w-full py-3 md:py-4 bg-espresso text-crema rounded-full font-bold uppercase tracking-widest hover:bg-gold hover:text-espresso transition-colors shadow-xl text-sm md:text-base"
                >
                  Add to Order — Rp {(selectedItem.price * qty).toLocaleString('id-ID')}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuSection;