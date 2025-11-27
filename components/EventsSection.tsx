import React, { useState } from 'react';
import { EVENTS } from '../constants';
import { Event } from '../types';
import { Calendar, Clock, MapPin, ArrowRight, X } from 'lucide-react';

const EventsSection: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const handleOpenEvent = (event: Event) => {
    setSelectedEvent(event);
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
  };

  const handleClaimPromo = () => {
    const message = encodeURIComponent("Halo Kopi Nusantara, saya ingin klaim Promo Kopi Pagi (Diskon 20% Kopi Hitam)!");
    window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 bg-stone-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <span className="font-script text-3xl text-coffee-medium block mb-2">Agenda Kami</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 mb-6">Events & Promosi</h2>
          <div className="w-24 h-1 bg-coffee-medium mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {EVENTS.map((event, index) => (
            <div 
              key={event.id}
              onClick={() => handleOpenEvent(event)}
              className={`cursor-pointer flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-lg border border-stone-100 hover:shadow-2xl transition-all duration-300 group ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur rounded-lg p-2 text-center min-w-[60px] shadow-sm">
                  <span className="block text-2xl font-bold text-coffee-dark font-serif">{event.date.split('-')[2]}</span>
                  <span className="block text-xs uppercase font-bold text-stone-500">Nov</span>
                </div>
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-coffee-dark/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              
              <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
                <h3 className="font-serif text-2xl font-bold text-stone-800 mb-3 group-hover:text-coffee-medium transition-colors">{event.title}</h3>
                <p className="text-stone-600 text-sm mb-6 leading-relaxed line-clamp-3">{event.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-stone-500 text-sm">
                    <Clock size={16} className="text-sand-peru" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-stone-500 text-sm">
                    <MapPin size={16} className="text-sand-peru" />
                    <span>Kopi Nusantara Main Hall</span>
                  </div>
                </div>

                <button className="self-start flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-coffee-dark hover:gap-4 transition-all">
                  Lihat Detail <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Banner */}
        <div className="mt-16 relative rounded-3xl overflow-hidden bg-earth-dark text-white p-12 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between bg-[#3E2723]">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/batik.png')]"></div>
           <div className="relative z-10 max-w-2xl">
             <h3 className="font-serif text-3xl font-bold mb-4">Promo Kopi Pagi!</h3>
             <p className="text-earth-olive opacity-80 mb-6 lg:mb-0">Dapatkan diskon 20% untuk semua menu kopi hitam setiap hari Senin sampai Jumat, pukul 08:00 - 10:00.</p>
           </div>
           <div className="relative z-10 mt-6 lg:mt-0">
             <button 
               onClick={handleClaimPromo}
               className="px-8 py-3 bg-[#C5A059] text-white font-bold rounded-full hover:bg-white hover:text-[#3E2723] transition-colors"
             >
               Ambil Promo
             </button>
           </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-espresso/90 backdrop-blur-md"
            onClick={handleCloseEvent}
          ></div>
          <div className="relative bg-crema w-full max-w-4xl rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-zoom-in max-h-[90vh]">
            <button 
              onClick={handleCloseEvent}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-espresso hover:bg-white transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-stone-200">
                <img 
                  src={selectedEvent.image} 
                  alt={selectedEvent.title} 
                  className="w-full h-full object-cover"
                />
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-[#F4EFE6]">
               <span className="text-[#C5A059] uppercase tracking-widest text-xs font-bold mb-2 block">Event Detail</span>
               <h2 className="font-serif text-3xl md:text-4xl text-[#1A1110] mb-6 leading-tight">{selectedEvent.title}</h2>
               
               <div className="space-y-4 mb-8 border-t border-[#1A1110]/10 pt-6">
                  <div className="flex items-start gap-4">
                     <div className="p-2 bg-[#1A1110]/5 rounded-lg text-[#1A1110]"><Calendar size={20} /></div>
                     <div>
                        <span className="block text-xs uppercase text-stone-500 font-bold">Tanggal</span>
                        <span className="text-[#1A1110] font-medium">{selectedEvent.date}</span>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="p-2 bg-[#1A1110]/5 rounded-lg text-[#1A1110]"><Clock size={20} /></div>
                     <div>
                        <span className="block text-xs uppercase text-stone-500 font-bold">Waktu</span>
                        <span className="text-[#1A1110] font-medium">{selectedEvent.time}</span>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="p-2 bg-[#1A1110]/5 rounded-lg text-[#1A1110]"><MapPin size={20} /></div>
                     <div>
                        <span className="block text-xs uppercase text-stone-500 font-bold">Lokasi</span>
                        <span className="text-[#1A1110] font-medium">Kopi Nusantara Main Hall</span>
                     </div>
                  </div>
               </div>

               <p className="text-stone-600 leading-relaxed mb-8">
                 {selectedEvent.description}
                 <br/><br/>
                 Segera amankan tempat Anda! Tempat terbatas untuk menjaga kenyamanan dan kualitas interaksi selama acara berlangsung.
               </p>

               <button 
                 onClick={() => {
                   window.open(`https://wa.me/6281234567890?text=Halo Kopi Nusantara, saya tertarik mendaftar untuk event: ${selectedEvent.title} pada tanggal ${selectedEvent.date}`, '_blank');
                 }}
                 className="w-full py-4 bg-[#1A1110] text-[#F4EFE6] rounded-xl font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#1A1110] transition-colors shadow-lg"
               >
                 Daftar Event (WhatsApp)
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsSection;