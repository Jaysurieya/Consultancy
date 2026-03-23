
import { Product, Category, Testimonial, ProductCollection } from './types';

export const COLORS = {
  primary: '#FFFFFF', // Pure Professional White
  secondary: '#F8FAFC', // Subtle Ice Gray
  accent1: '#7b2cbf', // Vibrant Violet
  accent2: '#e0aaff', // Cyber Lime (Yellow-Green)
  accent3: '#0F172A', // Deep Navy for Text
  text: '#1E293B', // Slate Charcoal
};

// Category & Type Structure (from onhover_items.txt)
export const CATEGORY_TYPES = {
  Men: ['White Shirt', 'Coloured Shirt', 'Dhotis'],
  Women: ['Sarees', 'Chudidhar / Salwar (material)', 'Chudidhar / Salwar (ready made)', 'Kurti', 'Tops', 'Leggings', 'Lehenga', 'Half Saree', 'Patiala Suit', 'Nighties'],
  'Bulk Orders': ['White Shirt', 'Inskirt', 'Towels']
};

export const PRODUCT_COLLECTIONS: ProductCollection[] = [
  { id: 'c1', name: 'Men' },
  { id: 'c2', name: 'Women' },
  { id: 'c3', name: 'Bulk Orders' },
];

export const CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Men Collection',
    image: 'https://images.unsplash.com/photo-1591047990852-58f0861eb775?auto=format&fit=crop&q=80',
    video: 'https://cdn.pixabay.com/video/2020/09/25/51159-464879269_large.mp4',
    description: 'Premium men\'s wear including shirts, dhotis, and traditional attire.'
  },
  {
    id: '2',
    name: 'Women Collection',
    image: 'https://images.unsplash.com/photo-1606663889908-b1d4282e7e25?auto=format&fit=crop&q=80',
    video: 'https://cdn.pixabay.com/video/2023/12/04/191845-890733519_large.mp4',
    description: 'Elegant women\'s collection featuring sarees, lehengas, kurtis and more.'
  },
  {
    id: '3',
    name: 'Bulk Orders',
    image: 'https://images.unsplash.com/photo-1572007062658-e132b1a0e15f?auto=format&fit=crop&q=80',
    video: 'https://cdn.pixabay.com/video/2023/10/19/185764-876378207_large.mp4',
    description: 'Wholesale and bulk products for retailers and businesses.'
  }
];

export const PRODUCTS: Product[] = [
  // Men Category
  {
    id: '1',
    name: 'Premium White Shirt',
    category: 'Men',
    price: 450,
    image: 'https://images.unsplash.com/photo-1596455607563-adc614c99682?auto=format&fit=crop&q=80',
    description: 'Classic premium white shirt in pure cotton fabric.',
    details: ['100% Cotton', 'Machine Washable', 'Available in all sizes']
  },
  {
    id: '2',
    name: 'Coloured Dress Shirt',
    category: 'Men',
    price: 520,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80',
    description: 'Stylish coloured shirt with intricate patterns.',
    details: ['100% Pure Cotton', 'Hand Crafted', 'Premium Finish']
  },
  {
    id: '3',
    name: 'Traditional Dhoti',
    category: 'Men',
    price: 650,
    image: 'https://images.unsplash.com/photo-1609689894572-70773525a0b3?auto=format&fit=crop&q=80',
    description: 'Traditional dhoti with gold borders, perfect for festivals.',
    details: ['Pure Cotton', 'Gold Border Design', 'Festival Ready']
  },
  
  // Women Category
  {
    id: '4',
    name: 'Silk Saree',
    category: 'Women',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07f382?auto=format&fit=crop&q=80',
    description: 'Elegant pure silk saree with traditional designs.',
    details: ['Pure Silk', 'Traditional Weave', '6.5 yards']
  },
  {
    id: '5',
    name: 'Chudidhar Salwar Material',
    category: 'Women',
    price: 350,
    image: 'https://images.unsplash.com/photo-1618519627891-ecb8be7bb95c?auto=format&fit=crop&q=80',
    description: 'Premium fabric for making chudidhar and salwar suits.',
    details: ['Cotton Blend', '2.5 meters', 'Ready to Stitch']
  },
  {
    id: '6',
    name: 'Ready Made Chudidhar',
    category: 'Women',
    price: 750,
    image: 'https://images.unsplash.com/photo-1605777874216-816ab8c5b87b?auto=format&fit=crop&q=80',
    description: 'Ready to wear perfect fit chudidhar suit.',
    details: ['Pure Cotton', 'All Sizes Available', 'Traditional Design']
  },
  {
    id: '7',
    name: 'Casual Kurti',
    category: 'Women',
    price: 450,
    image: 'https://images.unsplash.com/photo-1609689751322-e0762a5c9b2f?auto=format&fit=crop&q=80',
    description: 'Comfortable casual kurti for everyday wear.',
    details: ['Cotton', 'Easy Care', 'Modern Design']
  },
  {
    id: '8',
    name: 'Designer Top',
    category: 'Women',
    price: 380,
    image: 'https://images.unsplash.com/photo-1507182052504-ca125db28e2c?auto=format&fit=crop&q=80',
    description: 'Fashionable top with contemporary design.',
    details: ['Cotton Blend', 'All Sizes', 'Multiple Colors']
  },
  {
    id: '9',
    name: 'Cotton Leggings',
    category: 'Women',
    price: 250,
    image: 'https://images.unsplash.com/photo-1574701148212-403bdad8b34d?auto=format&fit=crop&q=80',
    description: 'Comfortable cotton leggings for everyday comfort.',
    details: ['100% Cotton', 'Stretchy', 'All Colors']
  },
  {
    id: '10',
    name: 'Silk Lehenga',
    category: 'Women',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1617132708738-a82e08c1d5e3?auto=format&fit=crop&q=80',
    description: 'Stunning silk lehenga for special occasions.',
    details: ['Pure Silk', 'Hand Embroidered', 'Wedding Ready']
  },
  {
    id: '11',
    name: 'Half Saree',
    category: 'Women',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1606933248051-5ce98edc3491?auto=format&fit=crop&q=80',
    description: 'Traditional half saree, perfect for ceremonies.',
    details: ['Cotton Silk Blend', 'Traditional Design', '3.5 meters']
  },
  {
    id: '12',
    name: 'Patiala Suit',
    category: 'Women',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1605777874216-816ab8c5b87b?auto=format&fit=crop&q=80',
    description: 'Authentic Patiala suit with traditional patterns.',
    details: ['Pure Cotton', 'Hand Woven', 'Breathable']
  },
  {
    id: '13',
    name: 'Silk Nightie',
    category: 'Women',
    price: 680,
    image: 'https://images.unsplash.com/photo-1605932656093-d42b70a75c91?auto=format&fit=crop&q=80',
    description: 'Comfortable silk nightie for a good night\'s sleep.',
    details: ['Pure Silk', 'Breathable', 'All Sizes']
  },
  
  // Bulk Orders Category
  {
    id: '14',
    name: 'Bulk White Shirt (MOQ: 30)',
    category: 'Bulk Orders',
    price: 350,
    image: 'https://images.unsplash.com/photo-1596455607563-adc614c99682?auto=format&fit=crop&q=80',
    description: 'Bulk wholesale white shirt for retail distribution.',
    details: ['Pure Cotton', 'MOQ: 30 pieces', 'Wholesale Price'],
    isBulk: true,
    moq: 30
  },
  {
    id: '15',
    name: 'Bulk Inskirt (MOQ: 50)',
    category: 'Bulk Orders',
    price: 180,
    image: 'https://images.unsplash.com/photo-1555707519-e21d0061b747?auto=format&fit=crop&q=80',
    description: 'Bulk inskirt for wholesale retailers.',
    details: ['Cotton Blend', 'MOQ: 50 pieces', 'Cost Effective'],
    isBulk: true,
    moq: 50
  },
  {
    id: '16',
    name: 'Bulk Towels (MOQ: 100)',
    category: 'Bulk Orders',
    price: 120,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80',
    description: 'High quality bulk towels for commercial use.',
    details: ['100% Cotton', 'MOQ: 100 pieces', 'Best Wholesale Rates'],
    isBulk: true,
    moq: 100
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Eleanor Vance',
    role: 'Lead Designer, Studio Nu',
    quote: 'The Luminescent Silk Organza has transformed how we approach lighting in our interior projects. An absolute game-changer.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Creative Director, VANTAGE',
    quote: 'J S TEXTILES consistently provides textiles that challenge the boundaries of conventional design.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '3',
    name: 'Sophia Laurent',
    role: 'Architectural Digest',
    quote: 'Their Obsidian Velvet is darker than anything weve sourced before. It creates a complete void of light.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80'
  }
];