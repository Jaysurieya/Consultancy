const mongoose = require('mongoose');
const Product = require('./models/product.model');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('MongoDB connected for seeding');
}).catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

const INITIAL_PRODUCTS = [
  // Men Category
  {
    name: 'Premium White Shirt',
    category: 'Men',
    type: 'White Shirt',
    price: 450,
    image: 'https://images.unsplash.com/photo-1596455607563-adc614c99682?auto=format&fit=crop&q=80',
    description: 'Classic premium white shirt in pure cotton fabric.',
    details: ['100% Cotton', 'Machine Washable', 'Available in all sizes'],
    inStock: true,
  },
  {
    name: 'Coloured Dress Shirt',
    category: 'Men',
    type: 'Coloured Shirt',
    price: 520,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80',
    description: 'Stylish coloured shirt with intricate patterns.',
    details: ['100% Pure Cotton', 'Hand Crafted', 'Premium Finish'],
    inStock: true,
  },
  {
    name: 'Traditional Dhoti',
    category: 'Men',
    type: 'Dhotis',
    price: 650,
    image: 'https://images.unsplash.com/photo-1609689894572-70773525a0b3?auto=format&fit=crop&q=80',
    description: 'Traditional dhoti with gold borders, perfect for festivals.',
    details: ['Pure Cotton', 'Gold Border Design', 'Festival Ready'],
    inStock: true,
  },
  
  // Women Category
  {
    name: 'Silk Saree',
    category: 'Women',
    type: 'Sarees',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07f382?auto=format&fit=crop&q=80',
    description: 'Elegant pure silk saree with traditional designs.',
    details: ['Pure Silk', 'Traditional Weave', '6.5 yards'],
    inStock: true,
  },
  {
    name: 'Chudidhar Salwar Material',
    category: 'Women',
    type: 'Chudidhar / Salwar (material)',
    price: 350,
    image: 'https://images.unsplash.com/photo-1618519627891-ecb8be7bb95c?auto=format&fit=crop&q=80',
    description: 'Premium fabric for making chudidhar and salwar suits.',
    details: ['Cotton Blend', '2.5 meters', 'Ready to Stitch'],
    inStock: true,
  },
  {
    name: 'Ready Made Chudidhar',
    category: 'Women',
    type: 'Chudidhar / Salwar (ready made)',
    price: 750,
    image: 'https://images.unsplash.com/photo-1605777874216-816ab8c5b87b?auto=format&fit=crop&q=80',
    description: 'Ready to wear perfect fit chudidhar suit.',
    details: ['Pure Cotton', 'All Sizes Available', 'Traditional Design'],
    inStock: true,
  },
  {
    name: 'Casual Kurti',
    category: 'Women',
    type: 'Kurti',
    price: 450,
    image: 'https://images.unsplash.com/photo-1609689751322-e0762a5c9b2f?auto=format&fit=crop&q=80',
    description: 'Comfortable casual kurti for everyday wear.',
    details: ['Cotton', 'Easy Care', 'Modern Design'],
    inStock: true,
  },
  {
    name: 'Designer Top',
    category: 'Women',
    type: 'Tops',
    price: 380,
    image: 'https://images.unsplash.com/photo-1507182052504-ca125db28e2c?auto=format&fit=crop&q=80',
    description: 'Fashionable top with contemporary design.',
    details: ['Cotton Blend', 'All Sizes', 'Multiple Colors'],
    inStock: true,
  },
  {
    name: 'Cotton Leggings',
    category: 'Women',
    type: 'Leggings',
    price: 250,
    image: 'https://images.unsplash.com/photo-1574701148212-403bdad8b34d?auto=format&fit=crop&q=80',
    description: 'Comfortable cotton leggings for everyday comfort.',
    details: ['100% Cotton', 'Stretchy', 'All Colors'],
    inStock: true,
  },
  {
    name: 'Silk Lehenga',
    category: 'Women',
    type: 'Lehenga',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1617132708738-a82e08c1d5e3?auto=format&fit=crop&q=80',
    description: 'Stunning silk lehenga for special occasions.',
    details: ['Pure Silk', 'Hand Embroidered', 'Wedding Ready'],
    inStock: true,
  },
  {
    name: 'Half Saree',
    category: 'Women',
    type: 'Half Saree',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1606933248051-5ce98edc3491?auto=format&fit=crop&q=80',
    description: 'Traditional half saree, perfect for ceremonies.',
    details: ['Cotton Silk Blend', 'Traditional Design', '3.5 meters'],
    inStock: true,
  },
  {
    name: 'Patiala Suit',
    category: 'Women',
    type: 'Patiala Suit',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1605777874216-816ab8c5b87b?auto=format&fit=crop&q=80',
    description: 'Authentic Patiala suit with traditional patterns.',
    details: ['Pure Cotton', 'Hand Woven', 'Breathable'],
    inStock: true,
  },
  {
    name: 'Silk Nightie',
    category: 'Women',
    type: 'Nighties',
    price: 680,
    image: 'https://images.unsplash.com/photo-1605932656093-d42b70a75c91?auto=format&fit=crop&q=80',
    description: 'Comfortable silk nightie for a good night\'s sleep.',
    details: ['Pure Silk', 'Breathable', 'All Sizes'],
    inStock: true,
  },
  
  // Bulk Orders Category
  {
    name: 'Bulk White Shirt (MOQ: 30)',
    category: 'Bulk Orders',
    type: 'White Shirt',
    price: 350,
    image: 'https://images.unsplash.com/photo-1596455607563-adc614c99682?auto=format&fit=crop&q=80',
    description: 'Bulk wholesale white shirt for retail distribution.',
    details: ['Pure Cotton', 'MOQ: 30 pieces', 'Wholesale Price'],
    isBulk: true,
    moq: 30,
    inStock: true,
  },
  {
    name: 'Bulk Inskirt (MOQ: 50)',
    category: 'Bulk Orders',
    type: 'Inskirt',
    price: 180,
    image: 'https://images.unsplash.com/photo-1555707519-e21d0061b747?auto=format&fit=crop&q=80',
    description: 'Bulk inskirt for wholesale retailers.',
    details: ['Cotton Blend', 'MOQ: 50 pieces', 'Cost Effective'],
    isBulk: true,
    moq: 50,
    inStock: true,
  },
  {
    name: 'Bulk Towels (MOQ: 100)',
    category: 'Bulk Orders',
    type: 'Towels',
    price: 120,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80',
    description: 'High quality bulk towels for commercial use.',
    details: ['100% Cotton', 'MOQ: 100 pieces', 'Best Wholesale Rates'],
    isBulk: true,
    moq: 100,
    inStock: true,
  }
];

const seedDB = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products.');

    // Seed initial products
    await Product.insertMany(INITIAL_PRODUCTS);
    console.log(`Successfully seeded database with ${INITIAL_PRODUCTS.length} products.`);

    process.exit(0);
  } catch (err) {
    console.error('Error seeding DB:', err);
    process.exit(1);
  }
};

seedDB();
