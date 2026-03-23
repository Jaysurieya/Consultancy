import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { COLORS } from './constants';
import Navbar from './components/Navbar';
import AuthPage from './components/AuthPage';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import FabricExplorer from './components/FabricExplorer';
import VideoShowcase from './components/VideoShowcase';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import CategoryPage from './components/CategoryPage';
import AdminLoginPage from './components/AdminLoginPage';
import ProfilePage from './components/ProfilePage';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import BulkOrdersPage from './components/BulkOrdersPage';
import AdminDashboard from './components/AdminDashboard';
import Chatbot from './components/Chatbot';
import toast from 'react-hot-toast';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activePage, setActivePage] = useState<'home' | 'auth' | 'category' | 'admin-auth' | 'admin-dashboard' | 'profile' | 'product' | 'cart' | 'bulk-orders'>('home');
  const [currentCategory, setCurrentCategory] = useState<string>('');
  const [currentProduct, setCurrentProduct] = useState<string>('');

  const [user, setUser] = useState<any>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Check url on mount for category routing
    const path = window.location.pathname;
    if (path.startsWith('/category/')) {
      const categorySlug = path.split('/category/')[1].replace(/\/$/, "");
      setCurrentCategory(categorySlug);
      setActivePage('category');
    } else if (path.startsWith('/product/')) {
      const productSlug = path.split('/product/')[1].replace(/\/$/, "");
      setCurrentProduct(productSlug);
      setActivePage('product');
    } else if (path === '/cart') {
      setActivePage('cart');
    } else if (path.startsWith('/bulk-orders')) {
      setActivePage('bulk-orders');
    } else if (path === '/admin') {
      setActivePage('admin-auth');
    } else if (path === '/admin-dashboard') {
      setActivePage('admin-dashboard');
    } else if (path === '/profile') {
      setActivePage('profile');
    }

    // Load user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const timer = setTimeout(() => setIsLoaded(true), 2000);
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1000);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully');
    setActivePage('home');
  };

  const navigateToProfileOrAuth = () => {
    if (user) {
      setActivePage('profile');
    } else {
      setActivePage('auth');
    }
  };

  if (!isLoaded && activePage !== 'category') {
    return (
      <div className="fixed inset-0 bg-[#10002b] flex flex-col items-center justify-center z-[9999]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative w-32 h-32 mb-8"
        >
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-t-4 border-b-4 border-[#e0aaff] rounded-full shadow-[0_0_30px_rgba(224, 170, 255,0.3)]"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1, 0.9, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border-l-4 border-r-4 border-[#7b2cbf] rounded-full shadow-[0_0_30px_rgba(123, 44, 191,0.3)]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black tracking-[0.2em] text-[#282c3f] font-serif"
        >
          J S TEXTILES
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#F8FAFC]">
      <CustomCursor />

      {activePage === 'home' && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 z-[110] origin-left"
          style={{ scaleX, backgroundColor: COLORS.accent2 }}
        />
      )}

      {activePage === 'home' && (
        <React.Fragment>
          <Navbar
            onNavigateAuth={navigateToProfileOrAuth}
            user={user}
          />

          <div className="flex flex-col min-h-screen pt-20">
            <main className="flex-1">
              <Hero />
              <div className="relative">
                <Categories />
                <FeaturedProducts />
              </div>
              <VideoShowcase />
              <FabricExplorer />
              <Testimonials />
              <Newsletter />
            </main>

            <Footer />
          </div>
        </React.Fragment>
      )}

      {activePage === 'auth' && (
        <AnimatePresence mode="wait">
          <AuthPage
            onNavigateHome={() => setActivePage('home')}
            onNavigateAdmin={() => setActivePage('admin-auth')}
          />
        </AnimatePresence>
      )}

      {activePage === 'admin-auth' && (
        <AnimatePresence mode="wait">
          <AdminLoginPage
            onNavigateHome={() => setActivePage('home')}
            onNavigateUserAuth={() => setActivePage('auth')}
          />
        </AnimatePresence>
      )}

      {activePage === 'admin-dashboard' && (
        <AnimatePresence mode="wait">
          <AdminDashboard />
        </AnimatePresence>
      )}

      {activePage === 'profile' && (
        <AnimatePresence mode="wait">
          <ProfilePage
            onNavigateHome={() => setActivePage('home')}
            onLogout={handleLogout}
          />
        </AnimatePresence>
      )}

      {activePage === 'category' && (
        <AnimatePresence mode="wait">
          <CategoryPage categorySlug={currentCategory} />
        </AnimatePresence>
      )}

      {activePage === 'bulk-orders' && (
        <AnimatePresence mode="wait">
          <BulkOrdersPage />
        </AnimatePresence>
      )}

      {activePage === 'product' && (
        <AnimatePresence mode="wait">
          <ProductPage productSlug={currentProduct} />
        </AnimatePresence>
      )}

      {activePage === 'cart' && (
        <AnimatePresence mode="wait">
          <CartPage />
        </AnimatePresence>
      )}

      <AnimatePresence>
        {showScrollTop && activePage === 'home' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-14 h-14 bg-[#e0aaff] shadow-[0_0_20px_rgba(224, 170, 255,0.5)] rounded-full flex items-center justify-center z-50 text-[#10002b] hover:bg-white transition-all group"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {activePage !== 'admin-auth' && activePage !== 'admin-dashboard' && (
        <Chatbot />
      )}
    </div>
  );
};

export default App;
