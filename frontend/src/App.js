import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { CategorySection } from './components/CategorySection';
import { CartSidebar } from './components/CartSidebar';
import { Footer } from './components/Footer';
import { menuData } from './data/mockMenu';
import { useCart } from './context/CartContext';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import './App.css';

const MenuPage = () => {
  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`, {
      duration: 2000,
    });
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
      <Header />
      <Hero data={menuData.hero} />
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
