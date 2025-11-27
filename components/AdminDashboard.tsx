import React, { useState } from 'react';
import { Lock, LayoutDashboard, Coffee, Calendar, Settings, LogOut, TrendingUp, Users, DollarSign, Plus, Edit2, Trash2, X, Check, XCircle, Save, Image as ImageIcon } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { MenuItem, MenuCategory } from '../types';

// Extended Reservation Type for Admin
interface AdminReservation {
  id: number;
  name: string;
  date: string;
  time: string;
  guests: number;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  notes?: string;
}

const AdminDashboard: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- DATA STATE ---
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [reservations, setReservations] = useState<AdminReservation[]>([
    { id: 1, name: 'Budi Santoso', date: '2023-11-20', time: '19:00', guests: 4, status: 'Confirmed', notes: 'Dekat jendela' },
    { id: 2, name: 'Siti Aminah', date: '2023-11-20', time: '20:00', guests: 2, status: 'Pending' },
    { id: 3, name: 'John Doe', date: '2023-11-21', time: '13:00', guests: 6, status: 'Confirmed', notes: 'Ulang tahun' },
    { id: 4, name: 'Ahmad Dani', date: '2023-11-22', time: '10:00', guests: 3, status: 'Cancelled' },
  ]);

  // --- MENU FORM STATE ---
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [menuForm, setMenuForm] = useState<Partial<MenuItem>>({
    name: '',
    description: '',
    price: 0,
    category: MenuCategory.COFFEE,
    image: '',
    rating: 5.0,
    popular: false
  });

  // --- HANDLERS: AUTH ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1945') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('PIN Salah!');
      setPin('');
    }
  };

  // --- HANDLERS: MENU ---
  const openAddMenuModal = () => {
    setEditingId(null);
    setMenuForm({
      name: '',
      description: '',
      price: 0,
      category: MenuCategory.COFFEE,
      image: `https://picsum.photos/400/300?random=${Date.now()}`,
      rating: 5.0,
      popular: false
    });
    setIsMenuModalOpen(true);
  };

  const openEditMenuModal = (item: MenuItem) => {
    setEditingId(item.id);
    setMenuForm({ ...item });
    setIsMenuModalOpen(true);
  };

  const handleDeleteMenu = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // Update Existing
      setMenuItems(prev => prev.map(item => 
        item.id === editingId ? { ...item, ...menuForm } as MenuItem : item
      ));
    } else {
      // Create New
      const newItem: MenuItem = {
        ...menuForm as MenuItem,
        id: Date.now().toString(),
      };
      setMenuItems(prev => [newItem, ...prev]);
    }
    setIsMenuModalOpen(false);
  };

  // --- HANDLERS: RESERVATIONS ---
  const handleStatusChange = (id: number, newStatus: AdminReservation['status']) => {
    setReservations(prev => prev.map(res => 
      res.id === id ? { ...res, status: newStatus } : res
    ));
  };

  const handleDeleteReservation = (id: number) => {
    if (window.confirm('Hapus data reservasi ini?')) {
      setReservations(prev => prev.filter(res => res.id !== id));
    }
  };

  // --- RENDER HELPERS ---
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Confirmed': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-stone-900 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none"></div>
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 bg-gold/20 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock size={32} />
            </div>
            <h2 className="font-serif text-3xl text-crema mb-2">Restricted Access</h2>
            <p className="text-stone-400 mb-8">Enter authorized personnel PIN to continue.</p>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-center text-2xl tracking-[1em] text-gold focus:outline-none focus:border-gold transition-colors"
                placeholder="••••"
                autoFocus
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full py-4 bg-gold text-espresso font-bold rounded-xl hover:bg-crema transition-colors uppercase tracking-widest"
              >
                Access Dashboard
              </button>
            </form>
            <p className="text-stone-600 text-xs mt-6">Hint: Independence Year</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 flex relative">
      {/* Sidebar */}
      <aside className="w-64 bg-espresso text-crema hidden md:flex flex-col fixed h-full z-20">
        <div className="p-8 border-b border-white/10">
          <h1 className="font-serif text-2xl font-bold">KOPI<span className="text-gold">.</span> ADMIN</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'menu', icon: Coffee, label: 'Menu Items' },
            { id: 'reservations', icon: Calendar, label: 'Reservations' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-gold text-espresso font-bold' : 'text-stone-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/5 rounded-xl transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8 overflow-y-auto">
        
        {/* === DASHBOARD TAB === */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-serif font-bold text-espresso">Dashboard Overview</h2>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Revenue', value: 'Rp 12.5M', icon: DollarSign, color: 'bg-green-100 text-green-700' },
                { label: 'Active Reservations', value: reservations.filter(r => r.status === 'Confirmed').length.toString(), icon: Users, color: 'bg-blue-100 text-blue-700' },
                { label: 'Total Menu Items', value: menuItems.length.toString(), icon: Coffee, color: 'bg-orange-100 text-orange-700' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center gap-4">
                  <div className={`p-4 rounded-xl ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-stone-500 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-stone-800">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity (Read Only) */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Today's Reservations</h3>
                <button onClick={() => setActiveTab('reservations')} className="text-gold hover:underline text-sm font-bold">Manage All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-stone-100 text-stone-500 text-sm uppercase">
                      <th className="pb-4 font-semibold">Customer</th>
                      <th className="pb-4 font-semibold">Time</th>
                      <th className="pb-4 font-semibold">Guests</th>
                      <th className="pb-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.slice(0, 5).map((res) => (
                      <tr key={res.id} className="border-b border-stone-50 last:border-0 hover:bg-stone-50 transition-colors">
                        <td className="py-4 font-medium text-stone-800">{res.name}</td>
                        <td className="py-4 text-stone-600">{res.time}</td>
                        <td className="py-4 text-stone-600">{res.guests} Pax</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(res.status)}`}>
                            {res.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* === MENU TAB === */}
        {activeTab === 'menu' && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-serif font-bold text-espresso">Menu Management</h2>
              <button 
                onClick={openAddMenuModal}
                className="px-6 py-3 bg-espresso text-crema rounded-full font-bold flex items-center gap-2 hover:bg-gold hover:text-espresso transition-colors"
              >
                <Plus size={18} /> Add New Item
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 group hover:shadow-md transition-shadow">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-stone-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-stone-800 line-clamp-1">{item.name}</h4>
                      <p className="text-gold text-sm font-bold mt-1">Rp {item.price.toLocaleString('id-ID')}</p>
                      <div className="flex justify-between items-center mt-1">
                        <p className="text-stone-400 text-xs uppercase">{item.category}</p>
                        {item.popular && <span className="text-[10px] bg-gold/20 text-gold px-2 py-0.5 rounded-full font-bold">POPULAR</span>}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                    <span className="text-xs text-stone-400 truncate max-w-[120px]">{item.description}</span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openEditMenuModal(item)}
                        className="p-2 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteMenu(item.id)}
                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === RESERVATIONS TAB (Functional) === */}
        {activeTab === 'reservations' && (
           <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-3xl font-serif font-bold text-espresso">Reservation Management</h2>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-stone-100 text-stone-500 text-sm uppercase">
                      <th className="pb-4 font-semibold pl-4">Customer</th>
                      <th className="pb-4 font-semibold">Date & Time</th>
                      <th className="pb-4 font-semibold">Details</th>
                      <th className="pb-4 font-semibold">Status</th>
                      <th className="pb-4 font-semibold text-right pr-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((res) => (
                      <tr key={res.id} className="border-b border-stone-50 last:border-0 hover:bg-stone-50 transition-colors">
                        <td className="py-4 pl-4">
                          <p className="font-bold text-stone-800">{res.name}</p>
                          <p className="text-xs text-stone-500">ID: #{res.id}</p>
                        </td>
                        <td className="py-4 text-stone-600">
                           <div className="flex flex-col">
                              <span className="font-medium">{res.date}</span>
                              <span className="text-sm">{res.time}</span>
                           </div>
                        </td>
                        <td className="py-4 text-stone-600">
                           <span className="block">{res.guests} Guests</span>
                           {res.notes && <span className="text-xs text-stone-400 italic">"{res.notes}"</span>}
                        </td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(res.status)}`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="py-4 text-right pr-4">
                           <div className="flex justify-end gap-2">
                              {res.status === 'Pending' && (
                                <>
                                  <button 
                                    onClick={() => handleStatusChange(res.id, 'Confirmed')}
                                    className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors" title="Confirm">
                                    <Check size={16} />
                                  </button>
                                  <button 
                                    onClick={() => handleStatusChange(res.id, 'Cancelled')}
                                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Cancel">
                                    <XCircle size={16} />
                                  </button>
                                </>
                              )}
                              {res.status !== 'Pending' && (
                                <button 
                                  onClick={() => handleStatusChange(res.id, 'Pending')}
                                  className="p-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-colors" title="Set Pending">
                                  <Settings size={16} />
                                </button>
                              )}
                              <button 
                                onClick={() => handleDeleteReservation(res.id)}
                                className="p-2 text-stone-400 hover:text-red-600 hover:bg-stone-100 rounded-lg transition-colors ml-2" title="Delete">
                                <Trash2 size={16} />
                              </button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
           </div>
        )}

        {/* === SETTINGS TAB === */}
        {activeTab === 'settings' && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-stone-400 animate-fade-in-up">
            <Settings size={64} className="mb-4 text-stone-300" />
            <p className="text-xl font-serif">Global Settings Under Construction</p>
          </div>
        )}
      </main>

      {/* === MODAL: ADD/EDIT MENU === */}
      {isMenuModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg relative z-10 shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center">
               <h3 className="font-serif text-2xl font-bold text-espresso">
                 {editingId ? 'Edit Menu Item' : 'Add New Item'}
               </h3>
               <button onClick={() => setIsMenuModalOpen(false)} className="text-stone-400 hover:text-espresso">
                 <X size={24} />
               </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
               <form id="menuForm" onSubmit={handleSaveMenu} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-gold transition-colors"
                      value={menuForm.name}
                      onChange={e => setMenuForm({...menuForm, name: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Price</label>
                        <input 
                          type="number" 
                          required 
                          min="0"
                          className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-gold transition-colors"
                          value={menuForm.price}
                          onChange={e => setMenuForm({...menuForm, price: Number(e.target.value)})}
                        />
                     </div>
                     <div>
                        <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Category</label>
                        <select 
                           className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-gold transition-colors"
                           value={menuForm.category}
                           onChange={e => setMenuForm({...menuForm, category: e.target.value as MenuCategory})}
                        >
                           {Object.values(MenuCategory).map(cat => (
                             <option key={cat} value={cat}>{cat}</option>
                           ))}
                        </select>
                     </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Description</label>
                    <textarea 
                      required 
                      rows={3}
                      className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-gold transition-colors resize-none"
                      value={menuForm.description}
                      onChange={e => setMenuForm({...menuForm, description: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Image URL</label>
                    <div className="flex gap-2">
                       <input 
                        type="url" 
                        required 
                        className="w-full p-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-gold transition-colors"
                        value={menuForm.image}
                        onChange={e => setMenuForm({...menuForm, image: e.target.value})}
                      />
                      <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center overflow-hidden border border-stone-200 flex-shrink-0">
                         {menuForm.image ? <img src={menuForm.image} className="w-full h-full object-cover" /> : <ImageIcon size={20} className="text-stone-300"/>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                     <input 
                       type="checkbox" 
                       id="popularCheck"
                       className="w-5 h-5 accent-gold"
                       checked={menuForm.popular}
                       onChange={e => setMenuForm({...menuForm, popular: e.target.checked})}
                     />
                     <label htmlFor="popularCheck" className="text-stone-700 font-medium">Mark as Popular / Bestseller</label>
                  </div>
               </form>
            </div>

            <div className="p-6 border-t border-stone-100 flex justify-end gap-3">
               <button 
                 type="button" 
                 onClick={() => setIsMenuModalOpen(false)}
                 className="px-6 py-3 rounded-xl font-bold text-stone-500 hover:bg-stone-100 transition-colors"
               >
                 Cancel
               </button>
               <button 
                 type="submit" 
                 form="menuForm"
                 className="px-6 py-3 bg-espresso text-crema rounded-xl font-bold hover:bg-gold hover:text-espresso transition-colors flex items-center gap-2"
               >
                 <Save size={18} /> Save Item
               </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;