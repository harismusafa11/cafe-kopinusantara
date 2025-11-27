import { MenuItem, MenuCategory, Testimonial, Event } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Kopi Gayo Aceh',
    description: 'Single origin Arabica dengan notes rempah dan kekentalan medium.',
    price: 35000,
    category: MenuCategory.COFFEE,
    image: 'https://files.catbox.moe/fubw82.jpg',
    rating: 4.8,
    popular: true
  },
  {
    id: '2',
    name: 'Es Kopi Susu Gula Aren',
    description: 'Blend robusta nusantara, susu segar, dan gula aren organik.',
    price: 28000,
    category: MenuCategory.COFFEE,
    image: 'https://files.catbox.moe/1zjiyk.jpg',
    rating: 4.9,
    popular: true
  },
  {
    id: '3',
    name: 'Toraja Kalosi',
    description: 'Kopi Sulawesi dengan acidity rendah dan aroma earthy yang khas.',
    price: 38000,
    category: MenuCategory.COFFEE,
    image: 'https://files.catbox.moe/olci2e.jpg',
    rating: 4.7,
    popular: false
  },
  {
    id: '4',
    name: 'Matcha Latte',
    description: 'Bubuk matcha premium import Jepang dengan steamed milk.',
    price: 32000,
    category: MenuCategory.NON_COFFEE,
    image: 'https://files.catbox.moe/7uc7ya.jpg',
    rating: 4.5,
    popular: false
  },
  {
    id: '5',
    name: 'Nasi Goreng Kampung',
    description: 'Resep warisan dengan ayam suwir, telur mata sapi, dan acar.',
    price: 45000,
    category: MenuCategory.FOOD,
    image: 'https://files.catbox.moe/ldtx7c.jpg',
    rating: 4.8,
    popular: true
  },
  {
    id: '6',
    name: 'Pisang Goreng Madu',
    description: 'Pisang raja pilihan digoreng crispy dengan siraman madu hutan.',
    price: 25000,
    category: MenuCategory.SNACK,
    image: 'https://files.catbox.moe/er7x74.jpg',
    rating: 4.9,
    popular: true
  },
  {
    id: '7',
    name: 'Wedang Jahe',
    description: 'Minuman tradisional jahe merah hangat untuk menenangkan.',
    price: 22000,
    category: MenuCategory.NON_COFFEE,
    image: 'https://files.catbox.moe/ntjnmg.jpg',
    rating: 4.6,
    popular: false
  },
  {
    id: '8',
    name: 'Singkong Goreng Keju',
    description: 'Singkong empuk merekah dengan taburan keju cheddar parut.',
    price: 20000,
    category: MenuCategory.SNACK,
    image: 'https://files.catbox.moe/hplx0u.jpg',
    rating: 4.7,
    popular: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Jonas Siregar',
    role: 'Food Blogger',
    comment: 'Kopi Gayo-nya salah satu yang terbaik yang pernah saya coba di Jakarta. Ambience-nya sangat Indonesia!',
    avatar: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: '2',
    name: 'Siti Aminah',
    role: 'Mahasiswa',
    comment: 'Tempat yang nyaman untuk nugas. Wi-Fi kencang dan Es Kopi Susu Gula Aren-nya juara.',
    avatar: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: '3',
    name: 'Boby Ling',
    role: 'Expat',
    comment: 'Authentic Indonesian flavors presented in a modern way. The staff is incredibly friendly.',
    avatar: 'https://picsum.photos/100/100?random=12'
  }
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Manual Brew Workshop',
    date: '2023-11-15',
    time: '14:00 - 16:00',
    description: 'Belajar teknik seduh V60 dan Aeropress bersama barista champion kami.',
    image: 'https://picsum.photos/600/400?random=20'
  },
  {
    id: '2',
    title: 'Live Accoustic Night',
    date: '2023-11-18',
    time: '19:00 - 22:00',
    description: 'Nikmati malam minggu dengan iringan musik akustik lokal dan promo spesial.',
    image: 'https://picsum.photos/600/400?random=21'
  }
];