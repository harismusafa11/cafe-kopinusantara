import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/Menu';
import Reservation from './components/Reservation';
import EventsSection from './components/EventsSection';
import LocationSection from './components/Location';
import Testimonials from './components/Testimonials';
import Reveal from './components/Reveal';
import AdminDashboard from './components/AdminDashboard';
import CartSidebar from './components/CartSidebar';
import { CartProvider } from './context/CartContext';
import { MENU_ITEMS, EVENTS } from './constants';
import { ArrowRight, ArrowUpRight, Star, MapPin } from 'lucide-react';

// Wrapper to scroll top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => {
  const popularItems = MENU_ITEMS.filter(item => item.popular).slice(0, 3);

  return (
    <>
      <Hero />
      
      {/* Intro / Philosophy Section with Overlapping Layout */}
      <section id="explore" className="py-32 bg-crema relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none"></div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center relative">
            
            {/* Image Cluster */}
            <div className="w-full lg:w-1/2 relative z-10 mb-20 lg:mb-0 lg:pr-12">
               <Reveal effect="fade-right">
                 <div className="relative">
                   {/* Main Image: Barista / Process (Vertical Arch) */}
                   <div className="w-[85%] ml-auto lg:ml-0 aspect-[3/4] overflow-hidden rounded-t-[200px] rounded-b-2xl shadow-2xl relative">
                     <div className="absolute inset-0 bg-espresso/10 mix-blend-multiply z-10"></div>
                     <img 
                       src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop" 
                       alt="Barista Crafting Coffee" 
                       className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                     />
                   </div>
                   
                   {/* Floating Secondary Image: Texture / Detail (Circle) */}
                   <div className="absolute -bottom-16 -left-8 lg:-right-12 lg:left-auto w-[55%] aspect-square rounded-full overflow-hidden border-[12px] border-crema shadow-2xl animate-float z-20">
                      <img 
                        src="https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=1974&auto=format&fit=crop" 
                        alt="Coffee Texture Detail"
                        className="w-full h-full object-cover scale-110" 
                      />
                   </div>
                   
                   {/* Decorative Element */}
                   <div className="absolute -z-10 top-20 -left-20 w-64 h-64 border border-gold/30 rounded-full"></div>
                 </div>
               </Reveal>
            </div>

            {/* Text Content */}
            <div className="w-full lg:w-1/2 lg:pl-12 relative z-20 mt-12 lg:mt-0">
               <Reveal effect="fade-left" delay={200}>
                 <div className="flex items-center gap-4 mb-6">
                   <div className="h-[1px] w-12 bg-espresso"></div>
                   <span className="uppercase tracking-[0.2em] text-sm font-semibold text-terracotta">Our Philosophy</span>
                 </div>
                 <h2 className="font-serif text-5xl md:text-7xl text-espresso leading-[1.1] mb-8">
                   We don't just brew coffee, <br/>
                   <span className="italic font-script text-6xl md:text-8xl text-gold relative block mt-2">
                     we craft memories.
                   </span>
                 </h2>
                 <p className="text-lg md:text-xl text-espresso/70 mb-8 leading-relaxed font-light max-w-lg">
                   Di Kopi Nusantara, kami percaya bahwa secangkir kopi adalah jembatan yang menghubungkan tradisi masa lalu dengan gaya hidup modern. Setiap biji yang kami pilih menceritakan kisah tanah asalnya.
                 </p>
                 
                 <div className="grid grid-cols-2 gap-8 mb-12 border-t border-espresso/10 pt-8">
                    <div>
                       <h3 className="font-serif text-4xl text-espresso mb-1">100%</h3>
                       <p className="text-xs font-bold uppercase tracking-widest text-gold">Lokal Beans</p>
                    </div>
                    <div>
                       <h3 className="font-serif text-4xl text-espresso mb-1">20+</h3>
                       <p className="text-xs font-bold uppercase tracking-widest text-gold">Origin Varieties</p>
                    </div>
                 </div>

                 <Link to="/location" className="inline-flex items-center gap-3 px-8 py-4 bg-espresso text-crema rounded-full hover:bg-gold hover:text-espresso transition-all duration-300 group shadow-xl">
                   <span className="font-medium tracking-wide">Visit Our Roastery</span>
                   <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" size={18} />
                 </Link>
               </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Separator */}
      <div className="bg-espresso py-6 overflow-hidden border-y border-white/10 flex select-none">
        {/* Track 1 */}
        <div className="animate-marquee whitespace-nowrap flex-shrink-0 flex items-center">
           {[...Array(4)].map((_, i) => (
             <span key={i} className="text-crema/20 font-serif text-4xl mx-8 font-outline-2">
               EST. 2025 — KOPI NUSANTARA — AUTHENTIC TASTE — 
             </span>
           ))}
        </div>
        {/* Track 2 (Duplicate for seamless loop) */}
        <div className="animate-marquee whitespace-nowrap flex-shrink-0 flex items-center">
           {[...Array(4)].map((_, i) => (
             <span key={`dup-${i}`} className="text-crema/20 font-serif text-4xl mx-8 font-outline-2">
               EST. 2025 — KOPI NUSANTARA — AUTHENTIC TASTE — 
             </span>
           ))}
        </div>
      </div>

      {/* Curated Menu Horizontal Scroll */}
      <section className="py-32 bg-crema relative">
        <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
           <Reveal>
             <h2 className="font-serif text-5xl text-espresso">Curated Favorites</h2>
           </Reveal>
           <Reveal delay={200}>
             <Link to="/menu" className="hidden md:flex items-center gap-2 px-6 py-3 border border-espresso/20 rounded-full hover:bg-espresso hover:text-crema transition-all">
               Full Menu <ArrowRight size={16} />
             </Link>
           </Reveal>
        </div>

        <div className="pl-6 md:pl-[max(2rem,calc((100vw-1280px)/2))] overflow-x-auto no-scrollbar pb-10">
           <div className="flex gap-8 w-max">
              {popularItems.map((item, index) => (
                 <Reveal key={item.id} delay={index * 100} effect="fade-left">
                    <Link to="/menu" className="group relative block w-[300px] md:w-[400px]">
                       <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative mb-6">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                          <div className="absolute top-6 right-6 bg-crema/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold shadow-lg">
                            <Star size={12} className="fill-gold text-gold" /> {item.rating}
                          </div>
                       </div>
                       <div className="flex justify-between items-start">
                          <div>
                             <h3 className="font-serif text-2xl text-espresso group-hover:text-gold transition-colors">{item.name}</h3>
                             <p className="text-espresso/60 text-sm mt-1">{item.category}</p>
                          </div>
                          <span className="font-sans font-bold text-lg text-espresso">
                             Rp {item.price.toLocaleString('id-ID')}
                          </span>
                       </div>
                    </Link>
                 </Reveal>
              ))}
              <div className="w-12"></div> {/* Spacer */}
           </div>
        </div>
      </section>

      {/* Aesthetic Parallax Divider */}
      <section className="h-[60vh] relative flex items-center justify-center bg-fixed bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1974&auto=format&fit=crop")' }}>
         <div className="absolute inset-0 bg-espresso/50"></div>
         <div className="relative z-10 text-center px-4">
            <Reveal effect="zoom-in">
              <p className="font-script text-5xl md:text-7xl text-crema mb-6">Experience the tradition</p>
              <Link to="/reservation" className="inline-block px-10 py-5 bg-gold text-espresso font-bold rounded-full hover:bg-crema transition-colors shadow-2xl hover:scale-105 transform duration-300">
                 Reserve Your Spot
              </Link>
            </Reveal>
         </div>
      </section>

      {/* Modern Events Teaser */}
      <section className="py-32 bg-espresso text-crema relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10">
           <div className="flex flex-col md:flex-row gap-16">
              <div className="w-full md:w-1/3">
                 <Reveal>
                   <span className="text-gold uppercase tracking-widest text-sm font-semibold mb-4 block">Gatherings</span>
                   <h2 className="font-serif text-5xl mb-6">Upcoming <br/>Events</h2>
                   <p className="text-white/60 mb-8 leading-relaxed">
                     Bergabunglah dengan komunitas kami. Dari sesi cupping intim hingga malam musik akustik.
                   </p>
                   <Link to="/events" className="text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-colors">
                     View All Events
                   </Link>
                 </Reveal>
              </div>
              <div className="w-full md:w-2/3">
                 {EVENTS.slice(0, 2).map((event, idx) => (
                    <Reveal key={event.id} delay={idx * 150} effect="fade-up">
                      <div className="flex items-center gap-6 py-8 border-b border-white/10 group cursor-pointer hover:bg-white/5 px-4 rounded-xl transition-colors">
                         <div className="hidden sm:block text-center min-w-[80px]">
                            <span className="block text-3xl font-serif text-gold">{event.date.split('-')[2]}</span>
                            <span className="text-xs uppercase tracking-wider text-white/50">Nov</span>
                         </div>
                         <div className="flex-grow">
                            <h3 className="font-serif text-2xl group-hover:text-gold transition-colors">{event.title}</h3>
                            <div className="flex items-center gap-4 mt-2 text-sm text-white/50">
                               <span className="flex items-center gap-1">{event.time}</span>
                               <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                               <span>Live at HQ</span>
                            </div>
                         </div>
                         <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-gold group-hover:border-gold group-hover:text-espresso transition-all">
                            <ArrowUpRight size={20} />
                         </div>
                      </div>
                    </Reveal>
                 ))}
              </div>
           </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <CartSidebar />
        <div className="font-sans text-espresso bg-crema min-h-screen flex flex-col">
          {/* Navbar is rendered conditionally based on path, or simpler: handle hiding navbar in AdminDashboard CSS */}
          <Routes>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/menu" element={<MenuSection />} />
                    <Route path="/reservation" element={<Reservation />} />
                    <Route path="/events" element={<EventsSection />} />
                    <Route path="/location" element={<LocationSection />} />
                  </Routes>
                </main>
              </>
            } />
          </Routes>
        </div>
      </HashRouter>
    </CartProvider>
  );
};

export default App;