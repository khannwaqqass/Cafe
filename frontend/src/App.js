import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { CategorySection } from './components/CategorySection';
import { CartSidebar } from './components/CartSidebar';
import { Footer } from './components/Footer';
import { useCart } from './context/CartContext';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { menuAPI } from './services/api';
import './App.css';

const MenuPage = () => {
  const { addToCart } = useCart();
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const data = await menuAPI.getMenu();
      setMenuData(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load menu:', err);
      setError('Failed to load menu. Please try again later.');
      toast.error('Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`, {
      duration: 2000,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-amber-900 font-semibold">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-600 font-semibold mb-4">{error}</p>
          <button
            onClick={loadMenu}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!menuData || !menuData.categories) {
    return null;
  }

  const heroData = {
    title: "Crafted with Passion",
    subtitle: "Every Cup Tells a Story",
    image: "https://images.unsplash.com/photo-1596098823457-74e360fcd023?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjB3YXJtJTIwYXRtb3NwaGVyZXxlbnwwfHx8fDE3ODUyNjU1Mjh8MA&ixlib=rb-4.1.0&q=85"
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
      <Header />
      <Hero data={heroData} />
      <Marquee />
      
      <div id="menu" className="pt-8">
        {menuData.categories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <Footer />
      <CartSidebar />
    </div>
  );
};

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MenuPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </CartProvider>
  );
}

export default App;
