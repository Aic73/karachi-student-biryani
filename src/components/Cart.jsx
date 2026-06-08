import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaTrash, FaPlus, FaMinus, FaWhatsapp, FaCheck } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    getItemTotalPrice
  } = useCart();
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const handleCheckout = () => {
    const message = `*New Order - Karachi Student Biryani*%0A%0A` +
      cart.map(item => 
        `- ${item.quantity}x ${item.name} (Rs. ${item.price})%0A` +
        (item.spiceLevel > 0 ? `  Spice Level: ${item.spiceLevel}/5%0A` : '') +
        (item.extras?.length > 0 ? 
          `  Extras:%0A${item.extras.map(extra => `    - ${extra.name} (+Rs. ${extra.price})`).join('%0A')}%0A` : '') +
        (item.specialInstructions ? `  Instructions: ${item.specialInstructions}%0A` : '') +
        `  Item Total: Rs. ${getItemTotalPrice(item).toFixed(2)}%0A`
      ).join('%0A') +
      `%0A*Subtotal: Rs. ${getTotalPrice().toFixed(2)}*%0A` +
      `*Total Items: ${getTotalItems()}*`;
    
    window.open(`https://wa.me/923325297504?text=${message}`, '_blank');
    setIsCartOpen(false);
  };

  return (
    <>
      {/* Added to Cart Toast Notification */}
      <AnimatePresence>
        {showAddedMessage && (
          <motion.div
            className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onAnimationComplete={() => setTimeout(() => setShowAddedMessage(false), 2000)}
          >
            <FaCheck className="mr-2" />
            Item added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Panel */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            className="fixed inset-0 z-50 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsCartOpen(false)}
            />
            
            {/* Cart Panel */}
            <motion.div 
              className="relative w-full max-w-md bg-white h-full shadow-xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
            >
              {/* Cart Header */}
              <div className="bg-gradient-to-r from-amber-600 to-amber-800 p-6 text-white">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold flex items-center">
                    <FaWhatsapp className="mr-3" />
                    Your Order
                  </h2>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-white hover:text-amber-200 text-xl"
                  >
                    <FaTimes />
                  </button>
                </div>
                <p className="mt-2">
                  {getTotalItems()} item{getTotalItems() !== 1 ? 's' : ''} • Rs. {getTotalPrice().toFixed(2)}
                </p>
              </div>
              
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="text-6xl mb-6">🍛</div>
                    <h3 className="text-xl font-bold text-amber-800 mb-2">Your cart is empty</h3>
                    <p className="text-amber-700">
                      Add delicious biryani from our menu
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div 
                        key={item.key || index}
                        className="border border-amber-200 rounded-lg p-4 bg-amber-50/30"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-amber-900">{item.name}</h3>
                                <p className="text-amber-700">Rs. {item.price}</p>
                              </div>
                              <p className="text-amber-800 font-medium">
                                Rs. {getItemTotalPrice(item).toFixed(2)}
                              </p>
                            </div>
                            
                            {item.spiceLevel > 0 && (
                              <div className="mt-2 flex items-center">
                                <span className="text-amber-700 mr-2 text-sm">Spice:</span>
                                {[...Array(5)].map((_, i) => (
                                  <span 
                                    key={i} 
                                    className={`w-3 h-3 rounded-full mx-0.5 ${
                                      i < item.spiceLevel 
                                        ? 'bg-amber-600' 
                                        : 'bg-amber-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                            
                            {item.extras?.length > 0 && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-amber-800">Extras:</p>
                                <ul className="text-sm text-amber-700">
                                  {item.extras.map((extra, extraIndex) => (
                                    <li key={extraIndex} className="flex justify-between">
                                      <span>• {extra.name}</span>
                                      <span>+Rs. {extra.price}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {item.specialInstructions && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-amber-800">Instructions:</p>
                                <p className="text-sm text-amber-700">{item.specialInstructions}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-amber-200/50">
                          <button 
                            onClick={() => removeFromCart(index)}
                            className="text-amber-700 hover:text-amber-900 flex items-center text-sm"
                          >
                            <FaTrash className="mr-1" /> Remove
                          </button>
                          
                          <div className="flex items-center">
                            <button 
                              className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center hover:bg-amber-200 transition-colors"
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <FaMinus className="text-amber-700" />
                            </button>
                            <span className="mx-3 font-medium">{item.quantity}</span>
                            <button 
                              className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center hover:bg-amber-200 transition-colors"
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                            >
                              <FaPlus className="text-amber-700" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="border-t border-amber-200 p-4 bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-amber-900">Subtotal:</span>
                    <span className="text-xl font-bold text-amber-700">
                      Rs. {getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-bold text-amber-900">Total Items:</span>
                    <span className="text-xl font-bold text-amber-700">
                      {getTotalItems()}
                    </span>
                  </div>
                  
                  <button
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-800 text-white py-3 rounded-lg font-bold flex items-center justify-center hover:opacity-90 transition-opacity"
                    onClick={handleCheckout}
                  >
                    <FaWhatsapp className="mr-2 text-lg" />
                    Confirm Order via WhatsApp
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Cart;