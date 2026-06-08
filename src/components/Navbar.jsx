import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaHome, FaUtensils, FaImages, FaPhone, FaInfoCircle, FaShoppingCart } from 'react-icons/fa';
import logo from '../assets/favicon-ksb.png';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const navbarRef = useRef(null);
  const { getTotalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDirection = currentScrollY > lastScrollY.current ? 'down' : 'up';
      const nearBottom = window.innerHeight + currentScrollY >= 
                        document.body.offsetHeight - 300;
      
      // Find which section is currently in view
      const sections = ['home', 'menu', 'about', 'gallery', 'contact'];
      const navbarHeight = navbarRef.current?.offsetHeight || 0;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Account for navbar height in detection
          if (rect.top <= navbarHeight + 20 && rect.bottom >= navbarHeight + 20) {
            setActiveSection(section);
          }
        }
      }
      
      if (currentScrollY > 100) {
        setScrolled(true);
        if (scrollDirection === 'down' && !nearBottom) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      } else {
        setScrolled(false);
        setHidden(false);
      }
      
      if (nearBottom) {
        setHidden(false);
      }
      
      lastScrollY.current = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Get the navbar height
      const navbarHeight = navbarRef.current?.offsetHeight || 0;
      
      // Get the element's position relative to the viewport
      const elementRect = element.getBoundingClientRect();
      const elementPosition = elementRect.top + window.pageYOffset;
      
      // Calculate the offset position with 20px buffer
      const offsetPosition = elementPosition - navbarHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setIsOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: <FaHome /> },
    { id: 'menu', label: 'Menu', icon: <FaUtensils /> },
    { id: 'about', label: 'About Us', icon: <FaInfoCircle /> },
    { id: 'gallery', label: 'Gallery', icon: <FaImages /> },
    { id: 'contact', label: 'Contact', icon: <FaPhone /> },
  ];

  return (
    <motion.header 
      ref={navbarRef}
      className={`fixed w-full z-50 transition-all duration-500 shadow-lg ${
        scrolled 
          ? 'backdrop-blur-md bg-amber-800/80 rounded-b-xl shadow-none py-3' 
          : 'shadow-lg py-4 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ 
        y: hidden ? -100 : 0 
      }}
      transition={{ 
        duration: 0.3,
        ease: "easeInOut"
      }}
      style={{
        borderRadius: scrolled ? '0 0 1rem 1rem' : '0',
        borderBottom: scrolled ? '1px solid rgba(251, 191, 36, 0.3)' : 'none'
      }}
    >
      <div className="container mx-auto px-4">
        {/* Mobile Layout */}
        <div className="md:hidden flex items-center justify-between">
          <div className="flex-1 flex justify-start">
            <button 
              className="flex items-center" 
              onClick={() => scrollToSection('home')}
              aria-label="Go to home section"
            >
              <motion.img 
                src={logo} 
                alt="Karachi Student Biryani Logo"
                className="h-12 transition-all duration-300"
                animate={{ 
                  scale: scrolled ? 0.9 : 1,
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  scale: { duration: 0.3 },
                  rotate: { duration: 1, repeat: Infinity, repeatDelay: 5 }
                }}
              />
            </button>
          </div>
          
          <div className="flex-1 flex justify-center">
            <button 
              className="relative"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
            >
              <FaShoppingCart className="text-xl text-white" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
          
          <div className="flex-1 flex justify-end">
            <button 
              className="text-xl z-50"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <FaTimes className="text-white" /> : <FaBars className="text-white" />}
            </button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button 
              className="flex items-center" 
              onClick={() => scrollToSection('home')}
              aria-label="Go to home section"
            >
              <motion.img 
                src={logo} 
                alt="Karachi Student Biryani Logo"
                className="h-12 transition-all duration-300"
                animate={{ 
                  scale: scrolled ? 0.9 : 1,
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  scale: { duration: 0.3 },
                  rotate: { duration: 1, repeat: Infinity, repeatDelay: 5 }
                }}
              />
            </button>
          </motion.div>
          
          <nav className="flex space-x-2">
            {navItems.map((item) => (
              <motion.button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center px-4 py-2 rounded-full transition-all ${
                  activeSection === item.id 
                    ? 'bg-amber-600 text-white' 
                    : 'text-amber-100 hover:bg-amber-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Go to ${item.label} section`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </nav>
          
          <button 
            className="relative"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
          >
            <FaShoppingCart className="text-xl text-white" />
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-amber-800/90 backdrop-blur-sm"
            style={{ borderRadius: '0 0 1rem 1rem' }}
          >
            <div className="container mx-auto px-4 py-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center py-3 px-4 my-2 rounded-lg ${
                    activeSection === item.id 
                      ? 'bg-amber-600 text-white' 
                      : 'text-amber-100 hover:bg-amber-700'
                  }`}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  aria-label={`Go to ${item.label} section`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;