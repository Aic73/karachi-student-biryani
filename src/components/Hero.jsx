import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { FaUtensils, FaClock, FaStar, FaPlus, FaMinus, FaShoppingCart, FaTimes, FaCheck } from 'react-icons/fa';

// Import images
import ChickenBiryani from '../assets/Hero_images/Chiken_biryani_img.png';
import MuttonBiryani from '../assets/Hero_images/Mutton_biryani_img.png';
import VegetableBiryani from '../assets/Hero_images/Vegetable_biryani_img.png';

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBiryani, setSelectedBiryani] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState(2); // 1-5 scale
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const { addToCart } = useCart();
  
  // Check screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const biryanis = [
    {
      id: 1,
      name: "Chicken Biryani",
      description: "Tender chicken cooked with aromatic spices and basmati rice",
      price: 1200, // PKR price
      time: "15-20 mins",
      rating: "4.8",
      color: "from-amber-600 to-amber-800",
      image: ChickenBiryani,
      ingredients: ["Basmati rice", "Chicken pieces", "Yogurt", "Onions", "Tomatoes", "Ginger-garlic paste", "Green chilies", "Biryani spices"],
      options: [
        { name: "Extra Chicken", price: 200 },
        { name: "Extra Rice", price: 100 },
        { name: "Raita", price: 50 },
        { name: "Salad", price: 50 }
      ]
    },
    {
      id: 2,
      name: "Mutton Biryani",
      description: "Premium mutton slow-cooked with special spices and rice",
      price: 1500, // PKR price
      time: "20-25 mins",
      rating: "4.9",
      color: "from-amber-700 to-amber-900",
      image: MuttonBiryani,
      ingredients: ["Basmati rice", "Mutton pieces", "Caramelized onions", "Mint leaves", "Saffron", "Ghee", "Biryani spices", "Fried onions"],
      options: [
        { name: "Extra Mutton", price: 300 },
        { name: "Extra Rice", price: 100 },
        { name: "Raita", price: 50 },
        { name: "Salad", price: 50 }
      ]
    },
    {
      id: 3,
      name: "Vegetable Biryani",
      description: "Fresh vegetables with aromatic spices and basmati rice",
      price: 800, // PKR price
      time: "10-15 mins",
      rating: "4.7",
      color: "from-amber-500 to-amber-700",
      image: VegetableBiryani,
      ingredients: ["Basmati rice", "Mixed vegetables", "Cashews", "Raisins", "Coconut milk", "Saffron", "Ghee", "Biryani spices"],
      options: [
        { name: "Extra Vegetables", price: 100 },
        { name: "Paneer", price: 150 },
        { name: "Raita", price: 50 },
        { name: "Salad", price: 50 }
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % biryanis.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [biryanis.length]);

  const openOrderModal = (biryani) => {
    setSelectedBiryani(biryani);
    setQuantity(1);
    setSpiceLevel(2);
    setSpecialInstructions('');
    setSelectedExtras([]);
    setIsModalOpen(true);
  };

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleExtra = (extra) => {
    setSelectedExtras(prev => 
      prev.includes(extra)
        ? prev.filter(item => item !== extra)
        : [...prev, extra]
    );
  };

  const calculateTotal = () => {
    if (!selectedBiryani) return 0;
    
    const extrasTotal = selectedExtras.reduce(
      (sum, extra) => sum + extra.price, 0
    );
    
    return (selectedBiryani.price + extrasTotal) * quantity;
  };

  const handleAddToCart = () => {
    if (selectedBiryani) {
      addToCart(selectedBiryani, quantity, {
        spiceLevel,
        extras: selectedExtras,
        specialInstructions
      });
      setIsModalOpen(false);
      setShowAddedMessage(true);
      setTimeout(() => setShowAddedMessage(false), 2000);
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-40 md:py-0"
      style={{
        background: "linear-gradient(135deg, #f97316 0%, #7c2d12 100%)"
      }}
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {showAddedMessage && (
          <motion.div
            className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <FaCheck className="mr-2" />
            Item added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 md:w-40 md:h-40 rounded-full bg-amber-400"></div>
        <div className="absolute bottom-20 right-20 w-30 h-30 md:w-60 md:h-60 rounded-full bg-amber-500"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 md:w-32 md:h-32 rounded-full bg-amber-300"></div>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row gap-8 md:gap-12 items-center">
          {/* Text content */}
          <motion.div
            className="w-full lg:w-1/2 mt-10 md:mt-0"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              Order Your <span className="text-amber-300">Favorite</span> Biryani
            </motion.h1>
            
            <motion.p 
              className="text-amber-100 text-base md:text-lg mb-6 md:mb-8 max-w-lg"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              Fresh and tasty biryani made with authentic spices and premium ingredients, served hot to your doorstep.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.7 }}
            >
              <motion.button 
                className="bg-gradient-to-r from-amber-500 to-amber-700 text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToMenu}
              >
                Explore Menu
                <FaUtensils className="ml-2" />
              </motion.button>
            </motion.div>
          </motion.div>
          
          {/* Biryani Slides */}
          <motion.div 
            className="relative w-full lg:w-1/2 h-[350px] sm:h-[400px] md:h-[500px] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {biryanis.map((biryani, index) => (
                index === activeSlide && (
                  <motion.div
                    key={biryani.id}
                    className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-br ${biryani.color}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.7 }}
                  >
                    <div className="relative h-full w-full flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-transparent to-transparent z-10"></div>
                      
                      {/* Dish image */}
                      <div className="relative z-20 w-full h-full flex items-center justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-amber-300/30 shadow-xl">
                          <img 
                            src={biryani.image} 
                            alt={biryani.name} 
                            className="w-full h-full object-cover transform scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-900/40"></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="relative z-20 p-4 md:p-6 bg-white/90 backdrop-blur-sm">
                      {/* Slide indicators - Moved to bottom */}
                      <div className="flex justify-center space-x-2 mb-4">
                        {biryanis.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveSlide(idx)}
                            className={`w-3 h-3 rounded-full transition-all ${
                              idx === activeSlide ? 'bg-amber-700 w-6' : 'bg-amber-300'
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                          />
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg md:text-xl font-bold text-amber-900">{biryani.name}</h3>
                        <p className="text-lg md:text-xl font-bold text-amber-700">Rs. {biryani.price}</p>
                      </div>
                      
                      <p className="text-amber-700 text-sm md:text-base mb-3 md:mb-4">{biryani.description}</p>
                      
                      <div className="flex justify-between mb-3">
                        <div className="flex items-center text-amber-700 text-sm md:text-base">
                          <FaClock className="mr-1" />
                          <span>{biryani.time}</span>
                        </div>
                        
                        <div className="flex items-center text-amber-700 text-sm md:text-base">
                          <FaStar className="text-amber-500 mr-1" />
                          <span>{biryani.rating}</span>
                        </div>
                      </div>
                      
                      <motion.button
                        className="w-full mt-3 bg-gradient-to-r from-amber-600 to-amber-800 text-white py-2 rounded-lg font-bold flex items-center justify-center"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => openOrderModal(biryani)}
                      >
                        Order Now
                      </motion.button>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      
      {/* Floating biryani icons */}
      {["🍗", "🍚", "🧅", "🌶️", "🍛", "🥘"].map((icon, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl md:text-4xl z-0"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: `${5 + Math.random() * 90}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "reverse",
            delay: index * 0.3
          }}
        >
          {icon}
        </motion.div>
      ))}
      
      {/* Order Modal */}
      <AnimatePresence>
        {isModalOpen && selectedBiryani && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <div 
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div 
              className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`bg-gradient-to-r ${selectedBiryani.color} p-6 text-white`}>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl md:text-3xl font-bold flex items-center">
                    <FaUtensils className="mr-3" />
                    Customize Your {selectedBiryani.name}
                  </h2>
                  <button 
                    className="text-white hover:text-amber-200 text-xl"
                    onClick={() => setIsModalOpen(false)}
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>
              
              {/* Modal Body */}
              <div className="p-6 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column - Image and Quantity */}
                  <div className="flex flex-col items-center">
                    <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-amber-300/30 shadow-lg mb-6">
                      <img 
                        src={selectedBiryani.image} 
                        alt={selectedBiryani.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex items-center justify-center mb-6">
                      <button 
                        className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center"
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      >
                        <FaMinus />
                      </button>
                      <span className="mx-6 text-2xl font-bold">{quantity}</span>
                      <button 
                        className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center"
                        onClick={() => setQuantity(q => q + 1)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-2xl font-bold text-amber-700">
                        Rs. {calculateTotal().toFixed(2)}
                      </p>
                      <p className="text-gray-500">Total for {quantity} {quantity === 1 ? 'item' : 'items'}</p>
                    </div>
                  </div>
                  
                  {/* Right Column - Customization */}
                  <div>
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-amber-800 mb-3">Ingredients</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedBiryani.ingredients.map((ingredient, i) => (
                          <span key={i} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm">
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-amber-800 mb-3">Spice Level</h3>
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map(level => (
                          <button
                            key={level}
                            className={`w-10 h-10 rounded-full mx-1 flex items-center justify-center ${
                              spiceLevel >= level 
                                ? 'bg-amber-600 text-white' 
                                : 'bg-amber-100 text-amber-700'
                            }`}
                            onClick={() => setSpiceLevel(level)}
                          >
                            {level}
                          </button>
                        ))}
                        <span className="ml-3 text-sm font-medium">
                          {spiceLevel === 1 ? 'Mild' : 
                           spiceLevel === 2 ? 'Medium' : 
                           spiceLevel === 3 ? 'Spicy' : 
                           spiceLevel === 4 ? 'Hot' : 'Extra Hot'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-amber-800 mb-3">Add Extras</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedBiryani.options.map((option, i) => (
                          <label key={i} className="flex items-center bg-amber-50 p-3 rounded-lg cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="mr-2 h-5 w-5 text-amber-600 rounded focus:ring-amber-500"
                              checked={selectedExtras.includes(option)}
                              onChange={() => toggleExtra(option)}
                            />
                            <span className="text-amber-800">{option.name}</span>
                            <span className="ml-auto text-amber-700 font-medium">+Rs.{option.price}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-amber-800 mb-3">Special Instructions</h3>
                      <textarea
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder="Extra spicy, no onions, etc."
                        className="w-full p-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        rows="3"
                      ></textarea>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button
                    className="px-6 py-3 bg-amber-100 text-amber-800 font-bold rounded-lg hover:bg-amber-200 transition-colors"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="flex-1 bg-gradient-to-r from-amber-600 to-amber-800 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center hover:opacity-90 transition-opacity"
                    onClick={handleAddToCart}
                  >
                    <FaShoppingCart className="mr-2" />
                    Add to Cart (Rs. {calculateTotal().toFixed(2)})
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;