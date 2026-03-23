import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import { useCart } from './CartContext';

interface ProductPageProps {
  productSlug: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  details?: string[];
  inStock: boolean;
}

const ProductPage: React.FC<ProductPageProps> = ({ productSlug }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${productSlug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productSlug]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image,
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = '/cart';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
        <Navbar onNavigateAuth={() => (window.location.href = '/')} />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-gray-400 text-lg">Loading product...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
        <Navbar onNavigateAuth={() => (window.location.href = '/')} />
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-gray-400 text-lg mb-4">Product not found</p>
          <button 
            onClick={() => window.history.back()}
            className="text-[#7b2cbf] font-bold hover:underline"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-20">
      <Navbar onNavigateAuth={() => (window.location.href = '/')} />

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-12">
        {/* Breadcrumb / Back Navigation */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => window.history.back()}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-[#7b2cbf] transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="text-sm text-gray-500">
            Home / {product.category} / <span className="text-[#282c3f] font-medium">{product.name}</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white p-6 lg:p-10 rounded-3xl shadow-sm">
          {/* Product Image Section */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden relative"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-600 hover:text-[#ff3f6c] transition-colors">
                <Heart size={20} />
              </button>
              {!product.inStock && (
                <div className="absolute bottom-4 left-4 bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                  Out of Stock
                </div>
              )}
            </motion.div>
          </div>

          {/* Product Info Section */}
          <div className="w-full lg:w-1/2 flex flex-col pt-4">
            <div className="text-xs font-bold text-[#7b2cbf] bg-[#7b2cbf]/10 w-max px-3 py-1 rounded-full mb-3 uppercase tracking-widest">
              {product.category}
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-[#282c3f] tracking-wide serif mb-2">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center bg-green-50 px-2 py-1 rounded text-green-700 text-sm font-bold">
                <span className="mr-1">4.5</span>
                <Star size={14} className="fill-green-700" />
              </div>
              <span className="text-sm text-gray-500">Verified Quality</span>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-bold text-[#282c3f] mr-4">₹{product.price}</span>
              <p className="text-xs text-green-600 font-bold mt-2">inclusive of all taxes</p>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-[#282c3f] mb-3">SELECT QUANTITY</h3>
              <div className="flex items-center border border-gray-300 rounded-full w-max">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-xl font-medium hover:text-[#7b2cbf]"
                >-</button>
                <div className="px-4 font-bold min-w-[3rem] text-center">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-xl font-medium hover:text-[#7b2cbf]"
                >+</button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 pb-8 border-b border-gray-100">
              <button 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-[#7b2cbf] hover:bg-[#7b2cbf]/90 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold tracking-widest text-sm transition-colors shadow-lg shadow-[#7b2cbf]/30"
              >
                ADD TO BAG
              </button>
              <button 
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 bg-[#10002b] hover:bg-[#240046] disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold tracking-widest text-sm transition-colors"
              >
                BUY NOW
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8">
              <div className="flex items-center text-sm text-gray-600">
                <ShieldCheck size={18} className="text-[#7b2cbf] mr-2" /> 100% Original Products
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Truck size={18} className="text-[#7b2cbf] mr-2" /> Free Delivery on prepay
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <RotateCcw size={18} className="text-[#7b2cbf] mr-2" /> Easy 14 days returns
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Share2 size={18} className="text-[#7b2cbf] mr-2" /> Share Product
              </div>
            </div>

            {/* Details Tabs */}
            <div className="mt-auto">
               <div className="flex gap-8 border-b border-gray-200 mb-4">
                 <button 
                   onClick={() => setActiveTab('description')}
                   className={`pb-2 font-bold text-sm transition-colors ${activeTab === 'description' ? 'text-[#7b2cbf] border-b-2 border-[#7b2cbf]' : 'text-gray-400 hover:text-gray-800'}`}
                 >
                   DESCRIPTION
                 </button>
                 <button 
                   onClick={() => setActiveTab('details')}
                   className={`pb-2 font-bold text-sm transition-colors ${activeTab === 'details' ? 'text-[#7b2cbf] border-b-2 border-[#7b2cbf]' : 'text-gray-400 hover:text-gray-800'}`}
                 >
                   SPECIFICATIONS
                 </button>
               </div>
               
               {activeTab === 'description' && (
                 <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-gray-600 text-sm leading-relaxed">
                   {product.description}
                 </motion.p>
               )}

               {activeTab === 'details' && (
                 <motion.ul initial={{opacity:0}} animate={{opacity:1}} className="list-disc pl-5 text-gray-600 text-sm leading-loose">
                   {product.details && product.details.length > 0 ? (
                     product.details.map((detail, i) => (
                       <li key={i}>{detail}</li>
                     ))
                   ) : (
                     <>
                       <li>Material: Premium Blend</li>
                       <li>Care Instructions: Hand wash or dry clean recommended</li>
                       <li>Origin: Ethically sourced and manufactured</li>
                     </>
                   )}
                 </motion.ul>
               )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
