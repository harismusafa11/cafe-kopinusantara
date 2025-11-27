import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-coffee-dark relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-coffee-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-earth-olive rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="font-script text-3xl text-sand-burlywood block mb-2">Kata Mereka</span>
            <h2 className="font-serif text-4xl font-bold text-white">Cerita Pelanggan</h2>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="overflow-hidden">
                <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {TESTIMONIALS.map((testi) => (
                        <div key={testi.id} className="w-full flex-shrink-0 px-4">
                            <div className="flex flex-col items-center text-center">
                                <div className="mb-6 relative">
                                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white/20">
                                        <img src={testi.avatar} alt={testi.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-sand-peru p-2 rounded-full text-white">
                                        <Quote size={16} fill="currentColor" />
                                    </div>
                                </div>
                                <p className="font-serif text-2xl md:text-3xl text-white italic mb-8 leading-relaxed">"{testi.comment}"</p>
                                <div>
                                    <h4 className="font-bold text-sand-almond text-lg tracking-wide uppercase">{testi.name}</h4>
                                    <span className="text-stone-400 text-sm">{testi.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Buttons */}
            <button 
                onClick={prev}
                className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-coffee-dark transition-all"
            >
                <ChevronLeft size={24} />
            </button>
            <button 
                onClick={next}
                className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-coffee-dark transition-all"
            >
                <ChevronRight size={24} />
            </button>
          </div>
        </div>
    </section>
  );
};

export default Testimonials;