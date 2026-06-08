// src/App.jsx
import React, { useState, useEffect } from 'react';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LoadingAnimation from './components/LoadingAnimation';
import Cart from './components/Cart';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Preload all critical images
    const preloadImages = [
      'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg',
      // Add other essential image URLs here
    ];
    
    const imagePromises = preloadImages.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = reject;
      });
    });

    // Set minimum loading time to 1.5 seconds
    const minLoadTime = new Promise(resolve => setTimeout(resolve, 1500));
    
    Promise.all([...imagePromises, minLoadTime])
      .then(() => {
        setIsLoading(false);
      })
      .catch(error => {
        console.error("Error preloading images", error);
        setIsLoading(false);
      });

    return () => clearTimeout(minLoadTime);
  }, []);

  return (
    <CartProvider>
      <div className="font-sans min-h-screen flex flex-col">
        {/* Always show Navbar (fixes scroll position calculation) */}
        <Navbar />
        
        {isLoading ? (
          <LoadingAnimation />
        ) : (
          <>
            <main className="flex-grow">
              <Hero id="home" />
              <Menu id="menu" />
              <About id="about" />
              <Gallery id="gallery" />
              <Contact id="contact" />
            </main>
            <Footer />
            <WhatsAppButton />
          </>
        )}
        
        {/* Cart and WhatsApp are always present */}
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;