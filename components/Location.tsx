import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 bg-stone-900 text-white flex flex-col justify-between">
      <div className="container mx-auto px-4 max-w-7xl flex-grow">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Info */}
          <div className="space-y-10">
            <div>
              <span className="font-script text-3xl text-sand-peru block mb-2">Kunjungi Kami</span>
              <h2 className="font-serif text-5xl font-bold mb-6">Lokasi & Kontak</h2>
              <p className="text-stone-400 text-lg leading-relaxed max-w-md">
                Kami berlokasi di jantung kota, tempat di mana hiruk pikuk bertemu dengan ketenangan secangkir kopi.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-sand-peru">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Alamat</h4>
                  <p className="text-stone-400">Jl. Kopi No. 123, Kemang,<br/>Jakarta Selatan, 12730</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-sand-peru">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Telepon</h4>
                  <p className="text-stone-400">+62 21 7890 1234</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-full text-sand-peru">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-stone-400">halo@kopinusantara.id</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Jam Operasional</h4>
              <ul className="space-y-2 text-stone-400">
                <li className="flex justify-between max-w-xs border-b border-white/10 pb-2">
                  <span>Senin - Jumat</span>
                  <span>08:00 - 22:00</span>
                </li>
                <li className="flex justify-between max-w-xs border-b border-white/10 pb-2">
                  <span>Sabtu - Minggu</span>
                  <span>09:00 - 23:00</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="h-[500px] w-full bg-stone-800 rounded-3xl overflow-hidden relative group">
             {/* Simulated Map */}
             <div className="absolute inset-0 bg-stone-700 flex items-center justify-center">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.03433621453!2d106.73711925345799!3d-6.284102927237887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1ec2422b423%3A0xbc0c44d6219445c8!2sKemang%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1698765432100!5m2!1sen!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="group-hover:filter-none transition-all duration-500"
                ></iframe>
             </div>
             {/* Marker Overlay */}
             <div className="absolute bottom-6 left-6 bg-white text-stone-900 p-4 rounded-xl shadow-lg max-w-xs pointer-events-none">
                <p className="font-bold text-sm">Kopi Nusantara HQ</p>
                <p className="text-xs text-stone-500">Tempat dimana cerita kopi dimulai.</p>
             </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            © 2023 Kopi Nusantara. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          </div>

          <div className="flex items-center gap-1 text-stone-500 text-sm">
            <span>Dibuat dengan</span>
            <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
            <span>untuk pecinta kopi</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LocationSection;