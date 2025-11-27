import React, { useEffect, useState } from 'react';
import { ArrowDown, Coffee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExplore = () => {
    const element = document.getElementById('explore');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookTable = () => {
    navigate('/reservation');
  };

  return (
    <section className="relative h-[110vh] flex items-center justify-center overflow-hidden bg-espresso">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop")',
          transform: `translateY(${offset * 0.5}px) scale(1.1)`,
        }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-espresso/40 via-transparent to-espresso"></div>
      
      {/* Grain Texture */}
      <div className="absolute inset-0 z-0 bg-grain opacity-20 pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
        
        <div className="mb-6 animate-fade-in-up">
           <span className="font-script text-4xl md:text-5xl text-gold tracking-wider">The Art of Indonesian Coffee</span>
        </div>

        <div className="relative">
          <h1 className="font-serif text-[12vw] leading-[0.85] text-crema font-medium tracking-tight mix-blend-overlay opacity-90 animate-fade-in-up delay-200">
            KOPI
          </h1>
          <h1 className="font-serif text-[12vw] leading-[0.85] text-transparent font-medium tracking-tight font-outline-2 animate-fade-in-up delay-300 -mt-2 md:-mt-8">
            NUSANTARA
          </h1>
          
          {/* Circular Badge */}
          <div className="hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 animate-spin-slow">
            <svg viewBox="0 0 100 100" width="140" height="140">
              <defs>
                <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
              </defs>
              <text fontSize="11" fill="#C5A059" letterSpacing="2px">
                <textPath xlinkHref="#circle">
                  PREMIUM QUALITY • SINCE 2023 • AUTHENTIC TASTE •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-crema">
              <Coffee size={24} />
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-xl text-lg md:text-xl text-crema/80 font-light leading-relaxed animate-fade-in-up delay-500">
          Menghadirkan kekayaan rasa dari sabang sampai merauke dalam setiap cangkir yang diseduh dengan sepenuh hati.
        </p>

        <div className="mt-12 flex flex-col md:flex-row gap-6 animate-fade-in-up delay-700">
           <button 
             onClick={handleExplore}
             className="group relative px-8 py-4 bg-crema text-espresso font-semibold rounded-full overflow-hidden transition-all hover:scale-105"
           >
             <span className="relative z-10 flex items-center gap-2">
               Explore Menu
               <ArrowDown className="group-hover:translate-y-1 transition-transform duration-300" size={18} />
             </span>
             <div className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
           </button>
           <button 
             onClick={handleBookTable}
             className="px-8 py-4 text-crema border border-crema/30 rounded-full hover:bg-white/5 transition-all backdrop-blur-sm"
           >
             Book a Table
           </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-12 left-6 md:left-12 flex items-center gap-4 text-crema/50 animate-fade-in-up delay-1000 cursor-pointer hover:text-gold transition-colors"
        onClick={handleExplore}
      >
         <div className="h-[1px] w-12 bg-crema/50"></div>
         <span className="text-xs tracking-[0.3em] uppercase">Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;