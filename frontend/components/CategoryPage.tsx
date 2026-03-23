import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

interface CategoryPageProps {
  categorySlug: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  type?: string;
  image: string;
  inStock: boolean;
  details?: string[];
}

// Maps URL slugs to { category, type } for filtering
const resolveSlug = (slug: string): { category?: string; type?: string; displayName: string } => {
  const s = slug.toLowerCase();

  // Direct category mappings
  const categoryMap: Record<string, string> = {
    'men': 'Men',
    'men-collection': 'Men',
    'women': 'Women',
    'women-collection': 'Women',
    'bulk-orders': 'Bulk Orders',
    'bulk': 'Bulk Orders',
  };

  if (categoryMap[s]) {
    return { category: categoryMap[s], displayName: categoryMap[s] };
  }

  // Type-level slug mappings (from Navbar mega-menu links)
  const typeMap: Record<string, { category: string; type: string; displayName: string }> = {
    'white-shirt': { category: 'Men', type: 'White Shirt', displayName: 'White Shirt' },
    'coloured-shirt': { category: 'Men', type: 'Coloured Shirt', displayName: 'Coloured Shirt' },
    'dhotis': { category: 'Men', type: 'Dhotis', displayName: 'Dhotis' },
    'sarees': { category: 'Women', type: 'Sarees', displayName: 'Sarees' },
    'chudidhar---salwar--material-': { category: 'Women', type: 'Chudidhar / Salwar (material)', displayName: 'Chudidhar / Salwar (material)' },
    'chudidhar---salwar--ready-made-': { category: 'Women', type: 'Chudidhar / Salwar (ready made)', displayName: 'Chudidhar / Salwar (ready made)' },
    'kurti': { category: 'Women', type: 'Kurti', displayName: 'Kurti' },
    'tops': { category: 'Women', type: 'Tops', displayName: 'Tops' },
    'leggings': { category: 'Women', type: 'Leggings', displayName: 'Leggings' },
    'lehenga': { category: 'Women', type: 'Lehenga', displayName: 'Lehenga' },
    'half-saree': { category: 'Women', type: 'Half Saree', displayName: 'Half Saree' },
    'patiala-suit': { category: 'Women', type: 'Patiala Suit', displayName: 'Patiala Suit' },
    'nighties': { category: 'Women', type: 'Nighties', displayName: 'Nighties' },
    'towels': { category: 'Bulk Orders', type: 'Towels', displayName: 'Towels' },
    'inskirt': { category: 'Bulk Orders', type: 'Inskirt', displayName: 'Inskirt' },
  };

  if (typeMap[s]) {
    return typeMap[s];
  }

  // Fallback: try case-insensitive match against type names by normalizing
  // Convert slug to readable form for display
  const displayName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return { type: displayName, displayName };
};

const CategoryPage: React.FC<CategoryPageProps> = ({ categorySlug }) => {
  const resolved = resolveSlug(categorySlug);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        if (res.ok) {
          const allProducts: Product[] = await res.json();
          
          let filtered: Product[];
          if (resolved.type) {
            // Filter by type (and optionally category)
            filtered = allProducts.filter(p => {
              const typeMatch = p.type && p.type.toLowerCase() === resolved.type!.toLowerCase();
              if (resolved.category) {
                return typeMatch && p.category.toLowerCase() === resolved.category.toLowerCase();
              }
              return typeMatch;
            });
          } else if (resolved.category) {
            // Filter by category only
            filtered = allProducts.filter(
              p => p.category.toLowerCase() === resolved.category!.toLowerCase()
            );
          } else {
            filtered = allProducts;
          }
          
          setProducts(filtered);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
      <Navbar onNavigateAuth={() => window.location.href = '/'} />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-6 py-12">
        {/* Header & Back Navigation */}
        <div className="flex items-center space-x-4 mb-12">
          <button 
            onClick={() => window.history.back()}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-[#7b2cbf] transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-[#282c3f] tracking-wide serif">
              {resolved.displayName}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {loading ? 'Loading products...' : `${products.length} product${products.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                <div className="aspect-[3/4] bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-5 bg-gray-200 rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-2">No products found for "{resolved.displayName}".</p>
            <p className="text-gray-400 text-sm">Check back soon or browse other categories.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, i) => (
              <motion.a
                key={product._id}
                href={`/product/${product._id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm group hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Out of Stock</span>
                    </div>
                  )}
                  {product.type && (
                    <div className="absolute top-3 left-3 bg-[#7b2cbf] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {product.type}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[#282c3f] group-hover:text-[#7b2cbf] transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-bold text-[#282c3f] text-lg">₹{product.price}</span>
                    <span className="text-[12px] font-bold text-[#7b2cbf] opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                      VIEW DETAILS
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
