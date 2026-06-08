import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaUtensils } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Reset success message after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: <FaFacebook />, url: "https://facebook.com", color: "text-blue-500", hover: "hover:text-blue-400" },
    { icon: <FaInstagram />, url: "https://instagram.com", color: "text-pink-500", hover: "hover:text-pink-400" },
    { icon: <FaWhatsapp />, url: "https://wa.me/923001234567", color: "text-green-500", hover: "hover:text-green-400" },
  ];

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", url: "#" },
        { name: "Menu", url: "#menu" },
        { name: "About Us", url: "#about" },
        { name: "Gallery", url: "#gallery" },
        { name: "Contact", url: "#contact" },
      ]
    },
    {
      title: "Our Menu",
      links: [
        { name: "Chicken Biryani", url: "#" },
        { name: "Mutton Biryani", url: "#" },
        { name: "Beef Biryani", url: "#" },
        { name: "Vegetable Biryani", url: "#" },
        { name: "Special Dishes", url: "#" },
      ]
    },
    {
      title: "Contact Info",
      links: [
        { name: "G-13 Markaz, Islamabad", icon: <FaMapMarkerAlt /> },
        { name: "biryani@karachistudent.com", icon: <FaEnvelope /> },
        { name: "0312-XXXXXXX", icon: <FaPhone /> },
        { name: "11:00 AM - 11:00 PM", icon: <FaClock /> },
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-amber-900 to-amber-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-amber-700 p-3 rounded-full mr-4">
                <FaUtensils className="text-2xl text-amber-300" />
              </div>
              <h3 className="text-2xl font-bold">
                Karachi Student Biryani
              </h3>
            </motion.div>
            
            <p className="text-amber-200 mb-6">
              Serving authentic Karachi-style biryani since 2010. Our secret recipes and traditional cooking methods bring the taste of Karachi to Islamabad.
            </p>
            
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${social.color} ${social.hover} text-2xl transition-transform`}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Footer Links Columns */}
          {footerLinks.map((section, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="text-lg font-bold mb-6 pb-2 border-b border-amber-700 inline-block">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a 
                      href={link.url || '#'} 
                      className="flex items-start text-amber-200 hover:text-amber-50 transition-colors"
                    >
                      {link.icon && <span className="mr-3 mt-1 text-amber-500">{link.icon}</span>}
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
          
          {/* Newsletter Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-6 pb-2 border-b border-amber-700 inline-block">
              Newsletter
            </h4>
            <p className="text-amber-200 mb-4">
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            
            <form onSubmit={handleSubscribe} className="mb-4">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-l-lg bg-amber-800 text-white placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
                <motion.button
                  type="submit"
                  className="bg-amber-600 px-4 rounded-r-lg font-medium"
                  whileHover={{ backgroundColor: '#D97706' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join
                </motion.button>
              </div>
            </form>
            
            {isSubscribed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-green-400 text-sm mt-2"
              >
                Thank you for subscribing!
              </motion.div>
            )}
            
            <div className="mt-6">
              <h5 className="font-bold mb-3">Payment Methods</h5>
              <div className="flex flex-wrap gap-2">
                {['Visa', 'MasterCard', 'JazzCash', 'EasyPaisa', 'Cash'].map((method, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 bg-amber-800 rounded-full text-sm"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Copyright Section */}
        <motion.div 
          className="border-t border-amber-800 pt-8 pb-4 text-center text-amber-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>Copyright © {currentYear} Karachi Student Biryani. All rights reserved.</p>
            
            <div className="mt-4 md:mt-0 flex space-x-4">
              <a href="#" className="hover:text-amber-200 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-200 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-amber-200 transition-colors">Sitemap</a>
            </div>
          </div>
          
          <div className="mt-4">
            <p>Made with ❤️ for biryani lovers in Islamabad</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;