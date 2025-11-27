import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar: React.FC = () => {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    totalPrice 
  } = useCart();

  // Generate WhatsApp Link for Checkout
  const handleCheckout = () => {
    const phone = "6281234567890"; // Ganti dengan nomor asli
    let message = "Halo Kopi Nusantara, saya ingin memesan:\n\n";
    
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.quantity}x) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
    });
    
    message += `\nTotal: Rp ${totalPrice.toLocaleString('id-ID')}`;
    message += "\n\nMohon info pembayaran. Terima kasih!";
    
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar Panel */}
      <div 
        className={`fixed top-0 right-0 h-[100dvh] w-full md:w-[450px] bg-crema shadow-2xl z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full relative">
          {/* Header */}
          <div className="p-4 md:p-6 border-b border-espresso/10 flex justify-between items-center bg-white/50">
            <h2 className="font-serif text-xl md:text-2xl text-espresso flex items-center gap-2">
              <ShoppingBag size={24} className="text-gold" />
              Your Order
            </h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-espresso/10 rounded-full transition-colors"
            >
              <X size={24} className="text-espresso" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-espresso/40">
                <ShoppingBag size={64} className="mb-4 opacity-20" />
                <p className="font-serif text-xl">Your cart is empty</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="mt-4 text-gold font-bold hover:underline"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-3 md:gap-4 animate-fade-in-up">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-stone-200 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0"> {/* min-w-0 ensures text truncation works */}
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-espresso text-sm md:text-base truncate pr-2">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-600 p-1 flex-shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-gold text-sm font-bold mb-2 md:mb-3">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                    <div className="flex items-center gap-2 md:gap-3">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-espresso/20 flex items-center justify-center hover:bg-espresso hover:text-white transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-medium text-espresso w-4 text-center text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-espresso/20 flex items-center justify-center hover:bg-espresso hover:text-white transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 md:p-6 border-t border-espresso/10 bg-white/50 safe-area-bottom">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <span className="text-espresso/60 uppercase text-xs md:text-sm tracking-wider">Total</span>
                <span className="font-serif text-2xl md:text-3xl text-espresso font-bold">
                  Rp {totalPrice.toLocaleString('id-ID')}
                </span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full py-3 md:py-4 bg-espresso text-crema rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gold hover:text-espresso transition-all group text-sm md:text-base"
              >
                Checkout WhatsApp
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;