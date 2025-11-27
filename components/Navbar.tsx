import React, { useState, useEffect } from 'react';
import { Coffee, Menu, X, ShoppingBag } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [secretCount, setSecretCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { setIsCartOpen, totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset secret count if idle for 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setSecretCount(0), 2000);
    return () => clearTimeout(timer);
  }, [secretCount]);

  const handleSecretClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newCount = secretCount + 1;
    setSecretCount(newCount);
    
    if (newCount === 5) {
      setSecretCount(0);
      navigate('/admin');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Events', path: '/events' },
    { name: 'Location', path: '/location' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-500 ${
        isScrolled 
          ? 'py-4' 
          : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6">
        <div 
          className={`flex justify-between items-center rounded-full px-6 py-3 transition-all duration-500 ${
             isScrolled 
               ? 'bg-espresso/80 backdrop-blur-md shadow-2xl border border-white/10 max-w-5xl mx-auto' 
               : 'bg-transparent border-transparent'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group z-50">
             <span className={`font-serif text-xl font-bold tracking-wide ${
               isScrolled || isMobileMenuOpen ? 'text-crema' : 'text-crema'
             }`}>
               KOPI
               <span 
                className="text-gold cursor-default select-none transition-all active:scale-150 inline-block"
                onClick={handleSecretClick}
                title="."
               >
                 .
               </span>
             </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans text-xs font-medium tracking-[0.1em] uppercase transition-all hover:text-gold ${
                  isActive(link.path)
                    ? 'text-gold'
                    : 'text-crema/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 z-50">
             {/* Cart Button */}
             <button 
               onClick={() => setIsCartOpen(true)}
               className={`relative p-2 rounded-full transition-colors ${
                 (isScrolled || isMobileMenuOpen) ? 'text-crema hover:bg-white/10' : 'text-crema hover:bg-white/10'
               }`}
             >
               <ShoppingBag size={20} />
               {totalItems > 0 && (
                 <span className="absolute top-0 right-0 bg-gold text-espresso text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-zoom-in">
                   {totalItems}
                 </span>
               )}
             </button>

            <Link 
              to="/reservation"
              className={`hidden md:block px-5 py-2 rounded-full font-medium text-xs uppercase tracking-wider transition-all ${
                isScrolled 
                  ? 'bg-crema text-espresso hover:bg-gold' 
                  : 'bg-gold text-espresso hover:bg-white'
              }`}
            >
              Book Table
            </Link>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-2xl focus:outline-none text-crema ml-2 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-espresso z-40 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Explicit Close Button inside Overlay for easier access */}
        <button 
            className="absolute top-8 right-8 text-crema p-2 hover:bg-white/10 rounded-full transition-colors z-50"
            onClick={() => setIsMobileMenuOpen(false)}
        >
            <X size={32} />
        </button>

        <div className="h-full flex flex-col justify-center items-center gap-8 p-8 relative">
            <div className="absolute inset-0 bg-grain opacity-10 pointer-events-none"></div>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-5xl font-serif z-10 hover:scale-105 transition-transform ${
                  isActive(link.path) ? 'text-gold italic' : 'text-crema'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservation"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 px-8 py-4 bg-crema text-espresso rounded-full font-bold uppercase tracking-widest z-10 active:scale-95 transition-transform"
            >
               Book A Table
            </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;