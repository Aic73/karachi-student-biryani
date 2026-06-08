import React, { useState } from 'react';
import { FaStar, FaUtensils, FaLeaf, FaFire, FaGlassMartiniAlt, FaPlus, FaMinus, FaShoppingCart, FaTimes, FaCheck } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

// Import all menu images
import BeefBiryani from '../assets/Menu_images/Beef_biryani.png';
import BeefChapliKabab from '../assets/Menu_images/Beef_chapli_kabab.png';
import ChickenTikka from '../assets/Menu_images/Chicken_Tikka.png';
import ChickenBiryani from '../assets/Menu_images/Chiken_biryani_img.png';
import ChickenBotti from '../assets/Menu_images/Chiken_botti.png';
import ChickenSeekhKabab from '../assets/Menu_images/Chiken_seekh_kabab.png';
import FishTikka from '../assets/Menu_images/Fish_tikka.png';
import HyderabadiBiryani from '../assets/Menu_images/Hydrabadi_biryani.png';
import LambChops from '../assets/Menu_images/Lamb_chops.png';
import LemonSoda from '../assets/Menu_images/Lamon_soda.png';
import Lassi from '../assets/Menu_images/Lassi.png';
import MangoLassi from '../assets/Menu_images/Mango_lassi.png';
import MasalaChai from '../assets/Menu_images/Masala_chai.png';
import MuttonBiryani from '../assets/Menu_images/Mutton_biryani_img.png';
import PaneerTikka from '../assets/Menu_images/Paneer_tikka.png';
import PawanBiryani from '../assets/Menu_images/Pawan_biryani.png';
import RoohAfza from '../assets/Menu_images/RoohAfzha.png';
import VegetableSamosa from '../assets/Menu_images/Vagetable_samosa.png';
import VegetableBiryani from '../assets/Menu_images/Vegetable_biryani_img.png';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('biryani');
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState(2);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const { addToCart } = useCart();
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const categories = [
    { id: 'biryani', name: 'Biryani', icon: <FaUtensils /> },
    { id: 'appetizers', name: 'Appetizers', icon: <FaLeaf /> },
    { id: 'grills', name: 'Grills', icon: <FaFire /> },
    { id: 'beverages', name: 'Beverages', icon: <FaGlassMartiniAlt /> },
  ];

  const menuItems = {
    biryani: [
      { 
        id: 1, 
        name: "Chicken Biryani", 
        price: 1200, 
        description: "Tender chicken with aromatic spices", 
        popular: true,
        ingredients: ["Basmati rice", "Chicken pieces", "Yogurt", "Onions", "Tomatoes", "Ginger-garlic paste", "Green chilies", "Biryani spices"],
        options: [
          { name: "Extra Chicken", price: 200 },
          { name: "Extra Rice", price: 100 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-600 to-amber-800",
        image: ChickenBiryani
      },
      { 
        id: 2, 
        name: "Beef Biryani", 
        price: 1500, 
        description: "Succulent beef pieces with basmati rice", 
        popular: true,
        ingredients: ["Basmati rice", "Beef pieces", "Yogurt", "Onions", "Tomatoes", "Ginger-garlic paste", "Biryani spices"],
        options: [
          { name: "Extra Beef", price: 300 },
          { name: "Extra Rice", price: 100 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-700 to-amber-900",
        image: BeefBiryani
      },
      { 
        id: 3, 
        name: "Mutton Biryani", 
        price: 1800, 
        description: "Premium mutton with special masala", 
        popular: true,
        ingredients: ["Basmati rice", "Mutton pieces", "Caramelized onions", "Mint leaves", "Saffron", "Ghee", "Biryani spices"],
        options: [
          { name: "Extra Mutton", price: 400 },
          { name: "Extra Rice", price: 100 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-700 to-amber-900",
        image: MuttonBiryani
      },
      { 
        id: 4, 
        name: "Vegetable Biryani", 
        price: 800, 
        description: "Fresh vegetables with fragrant rice",
        ingredients: ["Basmati rice", "Mixed vegetables", "Cashews", "Raisins", "Coconut milk", "Saffron", "Ghee", "Biryani spices"],
        options: [
          { name: "Extra Vegetables", price: 100 },
          { name: "Paneer", price: 150 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-500 to-amber-700",
        image: VegetableBiryani
      },
      { 
        id: 5, 
        name: "Prawn Biryani", 
        price: 1600, 
        description: "Juicy prawns in flavorful rice",
        ingredients: ["Basmati rice", "Prawns", "Yogurt", "Onions", "Tomatoes", "Ginger-garlic paste", "Biryani spices"],
        options: [
          { name: "Extra Prawns", price: 300 },
          { name: "Extra Rice", price: 100 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-600 to-amber-800",
        image: PawanBiryani
      },
      { 
        id: 6, 
        name: "Hyderabadi Biryani", 
        price: 1400, 
        description: "Authentic Hyderabadi style with dum cooking",
        ingredients: ["Basmati rice", "Chicken/Mutton", "Caramelized onions", "Mint leaves", "Saffron", "Ghee", "Biryani spices"],
        options: [
          { name: "Extra Meat", price: 300 },
          { name: "Extra Rice", price: 100 },
          { name: "Raita", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-600 to-amber-800",
        image: HyderabadiBiryani
      },
    ],
    appetizers: [
      { 
        id: 7, 
        name: "Chicken Tikka", 
        price: 800, 
        description: "Marinated chicken grilled to perfection",
        ingredients: ["Chicken pieces", "Yogurt", "Ginger-garlic paste", "Lemon juice", "Tikka spices"],
        options: [
          { name: "Extra Chicken", price: 200 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-500 to-amber-700",
        image: ChickenTikka
      },
      { 
        id: 8, 
        name: "Vegetable Samosa", 
        price: 200, 
        description: "Crispy pastry with spiced vegetables",
        ingredients: ["Flour", "Potatoes", "Peas", "Spices", "Herbs"],
        options: [
          { name: "Extra Chutney", price: 20 },
          { name: "Extra Samosa", price: 150 }
        ],
        color: "from-amber-400 to-amber-600",
        image: VegetableSamosa
      },
      { 
        id: 9, 
        name: "Chicken Seekh Kebab", 
        price: 750, 
        description: "Minced chicken kebabs with herbs",
        ingredients: ["Minced chicken", "Onions", "Garlic", "Ginger", "Herbs", "Spices"],
        options: [
          { name: "Extra Kebab", price: 200 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-500 to-amber-700",
        image: ChickenSeekhKabab
      },
      { 
        id: 10, 
        name: "Paneer Tikka", 
        price: 700, 
        description: "Grilled cottage cheese with spices",
        ingredients: ["Paneer", "Yogurt", "Ginger-garlic paste", "Tikka spices"],
        options: [
          { name: "Extra Paneer", price: 200 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-400 to-amber-600",
        image: PaneerTikka
      },
    ],
    grills: [
      { 
        id: 11, 
        name: "Chicken Boti", 
        price: 900, 
        description: "Boneless chicken marinated in spices",
        ingredients: ["Chicken pieces", "Yogurt", "Ginger-garlic paste", "Boti spices"],
        options: [
          { name: "Extra Chicken", price: 200 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-600 to-amber-800",
        image: ChickenBotti
      },
      { 
        id: 12, 
        name: "Beef Chapli Kebab", 
        price: 1000, 
        description: "Traditional Peshawari-style kebab",
        ingredients: ["Minced beef", "Tomatoes", "Onions", "Herbs", "Spices"],
        options: [
          { name: "Extra Kebab", price: 250 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-700 to-amber-900",
        image: BeefChapliKabab
      },
      { 
        id: 13, 
        name: "Fish Tikka", 
        price: 950, 
        description: "Marinated fish grilled to perfection",
        ingredients: ["Fish fillets", "Yogurt", "Ginger-garlic paste", "Tikka spices"],
        options: [
          { name: "Extra Fish", price: 250 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-500 to-amber-700",
        image: FishTikka
      },
      { 
        id: 14, 
        name: "Lamb Chops", 
        price: 1200, 
        description: "Tender lamb chops with special marinade",
        ingredients: ["Lamb chops", "Yogurt", "Ginger-garlic paste", "Herbs", "Spices"],
        options: [
          { name: "Extra Chops", price: 300 },
          { name: "Extra Sauce", price: 50 },
          { name: "Salad", price: 50 }
        ],
        color: "from-amber-700 to-amber-900",
        image: LambChops
      },
    ],
    beverages: [
      { 
        id: 15, 
        name: "Lassi", 
        price: 150, 
        description: "Traditional yogurt drink",
        ingredients: ["Yogurt", "Water", "Sugar", "Cardamom"],
        options: [
          { name: "Sweet", price: 0 },
          { name: "Salty", price: 0 },
          { name: "Mango", price: 50 }
        ],
        color: "from-amber-300 to-amber-500",
        image: Lassi
      },
      { 
        id: 16, 
        name: "Mango Lassi", 
        price: 200, 
        description: "Sweet mango blended with yogurt",
        ingredients: ["Yogurt", "Mango pulp", "Sugar", "Cardamom"],
        options: [
          { name: "Extra Mango", price: 50 },
          { name: "Extra Sweet", price: 0 }
        ],
        color: "from-amber-400 to-amber-600",
        image: MangoLassi
      },
      { 
        id: 17, 
        name: "Masala Chai", 
        price: 100, 
        description: "Spiced Indian tea",
        ingredients: ["Tea leaves", "Milk", "Ginger", "Cardamom", "Cinnamon"],
        options: [
          { name: "Extra Spicy", price: 0 },
          { name: "Extra Sweet", price: 0 }
        ],
        color: "from-amber-600 to-amber-800",
        image: MasalaChai
      },
      { 
        id: 18, 
        name: "Fresh Lime Soda", 
        price: 120, 
        description: "Refreshing soda with lime",
        ingredients: ["Soda water", "Lime juice", "Sugar", "Salt"],
        options: [
          { name: "Sweet", price: 0 },
          { name: "Salty", price: 0 }
        ],
        color: "from-amber-300 to-amber-500",
        image: LemonSoda
      },
      { 
        id: 19, 
        name: "Rooh Afza", 
        price: 150, 
        description: "Traditional rose-flavored drink",
        ingredients: ["Rooh Afza syrup", "Milk/Water", "Sugar"],
        options: [
          { name: "With Milk", price: 0 },
          { name: "With Water", price: 0 }
        ],
        color: "from-amber-500 to-amber-700",
        image: RoohAfza
      },
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const detailVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.3 }
    }
  };

  const openOrderModal = (item) => {
    setSelectedItem(item);
    setQuantity(1);
    setSpiceLevel(2);
    setSpecialInstructions('');
    setSelectedExtras([]);
  };

  const toggleExtra = (extra) => {
    setSelectedExtras(prev => 
      prev.includes(extra)
        ? prev.filter(item => item !== extra)
        : [...prev, extra]
    );
  };

  const calculateTotal = () => {
    if (!selectedItem) return 0;
    
    const extrasTotal = selectedExtras.reduce(
      (sum, extra) => sum + extra.price, 0
    );
    
    return (selectedItem.price + extrasTotal) * quantity;
  };

const handleAddToCart = () => {
  if (selectedItem) {
    addToCart(selectedItem, quantity, {
      spiceLevel,
      extras: selectedExtras,
      specialInstructions
    });
    setSelectedItem(null);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 2000);
  }
};

  return (
    <section id="menu" className="py-16 bg-gradient-to-b from-amber-50 to-amber-100">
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

      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Karachi Student Biryani</h2>
          <div className="w-24 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto">
            Authentic flavors crafted with passion and tradition. Experience the taste that made us famous.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`flex items-center px-5 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-700 text-white shadow-lg'
                  : 'bg-amber-200 text-amber-800 hover:bg-amber-300'
              }`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Menu Items */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {menuItems[activeCategory].map((item) => (
            <motion.div
              key={item.id}
              className={`bg-white rounded-xl overflow-hidden shadow-lg relative cursor-pointer group ${
                selectedItem?.id === item.id ? 'ring-4 ring-amber-500' : ''
              }`}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              onClick={() => openOrderModal(item)}
            >
              {item.popular && (
                <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center z-10">
                  <FaStar className="mr-1" /> Popular
                </div>
              )}
              
              <div className={`h-48 bg-gradient-to-r ${item.color} relative overflow-hidden`}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{item.name}</h3>
                  <p className="text-amber-200 font-medium">Rs. {item.price}</p>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-700">{item.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-amber-700 font-medium">View Details</span>
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Contact */}
        <motion.div 
          className="mt-20 pt-8 border-t border-amber-300 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold text-amber-900 mb-2">Karachi Student Biryani</h3>
            <p className="text-amber-800">123 Food Street, Karachi, Pakistan</p>
            <p className="text-amber-800 mt-1">Open: 11:00 AM - 11:00 PM</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-amber-800 font-medium">contact@karachistudentbiryani.com</p>
            <p className="text-amber-800 mt-1">+92 300 1234567</p>
            <p className="text-amber-700 mt-3 font-bold">"The Taste of Tradition"</p>
          </div>
        </motion.div>
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <div 
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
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
              <div className={`bg-gradient-to-r ${selectedItem.color} p-6 text-white`}>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl md:text-3xl font-bold flex items-center">
                    <FaUtensils className="mr-3" />
                    Customize Your {selectedItem.name}
                  </h2>
                  <button 
                    className="text-white hover:text-amber-200 text-xl"
                    onClick={() => setSelectedItem(null)}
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
                        src={selectedItem.image} 
                        alt={selectedItem.name}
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
                        {selectedItem.ingredients.map((ingredient, i) => (
                          <span key={i} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm">
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {activeCategory !== 'beverages' && (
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
                    )}
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-amber-800 mb-3">Add Extras</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedItem.options.map((option, i) => (
                          <label key={i} className="flex items-center bg-amber-50 p-3 rounded-lg cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="mr-2 h-5 w-5 text-amber-600 rounded focus:ring-amber-500"
                              checked={selectedExtras.includes(option)}
                              onChange={() => toggleExtra(option)}
                            />
                            <span className="text-amber-800">{option.name}</span>
                            <span className="ml-auto text-amber-700 font-medium">
                              {option.price > 0 ? `+Rs.${option.price}` : 'Free'}
                            </span>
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
                    onClick={() => setSelectedItem(null)}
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

export default Menu;