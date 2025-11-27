import React, { useState } from 'react';
import { Calendar, Clock, Users, MessageSquare, CheckCircle } from 'lucide-react';

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen pt-28 pb-20 px-4 bg-stone-100 flex items-center justify-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg w-full animate-[scaleUp_0.4s_cubic-bezier(0.175,0.885,0.32,1.275)]">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">Reservasi Berhasil!</h2>
          <p className="text-stone-600 mb-8">Terima kasih, {formData.name}. Meja Anda telah dipesan untuk {formData.date} pukul {formData.time}. Kami telah mengirimkan konfirmasi ke nomor WhatsApp Anda.</p>
          <button 
            onClick={() => { setStatus('idle'); setFormData({ name: '', phone: '', date: '', time: '', guests: '2', notes: '' }) }}
            className="text-coffee-dark font-medium hover:underline underline-offset-4"
          >
            Buat Reservasi Baru
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 bg-gradient-to-b from-stone-50 to-stone-200">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12 rounded-3xl overflow-hidden bg-white shadow-2xl">
          
          {/* Left: Image/Info */}
          <div className="hidden lg:block w-1/2 relative bg-stone-900">
             <div 
               className="absolute inset-0 opacity-60 bg-cover bg-center"
               style={{ backgroundImage: 'url("https://picsum.photos/800/1200?grayscale")' }}
             ></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
             <div className="relative z-10 h-full flex flex-col justify-end p-12 text-white">
                <span className="font-script text-4xl text-sand-burlywood mb-2">Suasana Nyaman</span>
                <h2 className="font-serif text-5xl font-bold mb-6">Book Your Table</h2>
                <p className="text-stone-300 text-lg leading-relaxed mb-8">
                  Nikmati pengalaman ngopi terbaik bersama kerabat dan keluarga. Reservasi tempat duduk favorit Anda sekarang.
                </p>
                <div className="flex gap-8">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-sand-almond mb-1">Jam Buka</span>
                    <span className="font-bold text-xl">08:00 - 22:00</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-sand-almond mb-1">Telepon</span>
                    <span className="font-bold text-xl">+62 812 3456 7890</span>
                  </div>
                </div>
             </div>
          </div>

          {/* Right: Form */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16">
            <div className="text-center lg:text-left mb-10">
              <h2 className="font-serif text-3xl font-bold text-stone-800 mb-2">Form Reservasi</h2>
              <p className="text-stone-500">Silakan isi data diri Anda untuk reservasi.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide">Nama Lengkap</label>
                  <input 
                    type="text" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium focus:ring-1 focus:ring-coffee-medium transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide">No. Telepon (WA)</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange} 
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium focus:ring-1 focus:ring-coffee-medium transition-all"
                    placeholder="0812..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide flex items-center gap-2">
                    <Calendar size={14} /> Tanggal
                  </label>
                  <input 
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide flex items-center gap-2">
                    <Clock size={14} /> Jam
                  </label>
                  <input 
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide flex items-center gap-2">
                    <Users size={14} /> Orang
                  </label>
                  <select 
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium appearance-none"
                  >
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} Orang</option>)}
                    <option value="9+">Lebih dari 8</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700 uppercase tracking-wide flex items-center gap-2">
                  <MessageSquare size={14} /> Catatan Tambahan (Opsional)
                </label>
                <textarea 
                  rows={3}
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-coffee-medium transition-all resize-none"
                  placeholder="Request khusus (kursi bayi, outdoor, dll)..."
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-gradient-to-r from-coffee-dark to-coffee-medium text-white font-bold tracking-widest uppercase rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Memproses...' : 'Konfirmasi Reservasi'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;