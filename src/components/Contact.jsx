import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-gradient-to-b from-amber-50 to-amber-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-amber-200 blur-xl"></div>
        <div className="absolute bottom-10 right-20 w-60 h-60 rounded-full bg-amber-300 blur-xl"></div>
        <div className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-amber-400 blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Contact Us</h2>
          <div className="w-24 h-1 bg-amber-700 mx-auto mb-6"></div>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto">
            Have questions or feedback? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Contact Info & Form */}
          <motion.div 
            className="lg:w-1/2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="bg-white rounded-2xl shadow-xl p-6 mb-6"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold text-amber-800 mb-4">Get in Touch</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <div className="mt-1 mr-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <FaPhone className="text-amber-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold">Phone</h3>
                    <p className="text-gray-700 text-sm">+92 312 345 6789</p>
                    <a 
                      href="https://wa.me/923123456789" 
                      className="text-xs text-amber-700 hover:text-amber-900 flex items-center mt-1"
                    >
                      <FaWhatsapp className="mr-1" /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <FaEnvelope className="text-amber-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="text-gray-700 text-sm">info@karachistudentbiryani.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <FaMapMarkerAlt className="text-amber-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold">Address</h3>
                    <p className="text-gray-700 text-sm">G-13 Markaz, Islamabad</p>
                    <p className="text-gray-600 text-xs">Near Quaid-e-Azam University</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="mt-1 mr-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <FaClock className="text-amber-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold">Opening Hours</h3>
                    <p className="text-gray-700 text-sm">11:00 AM - 11:00 PM</p>
                    <p className="text-gray-600 text-xs">Monday - Sunday</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div 
              className="bg-white rounded-2xl shadow-xl p-6"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold text-amber-800 mb-4">Send us a Message</h3>
              
              {isSubmitted ? (
                <motion.div 
                  className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="font-bold">Thank you for your message!</p>
                  <p>We'll get back to you as soon as possible.</p>
                </motion.div>
              ) : null}
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 mb-1 text-sm font-medium" htmlFor="name">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-1 text-sm font-medium" htmlFor="email">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 mb-1 text-sm font-medium" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-1 text-sm font-medium" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-1 text-sm font-medium" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      required
                    ></textarea>
                  </div>
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-800 text-white py-3 rounded-lg font-medium flex items-center justify-center text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <FaPaperPlane className="ml-2" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
          
          {/* Compact Map Section */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-80 w-full rounded-2xl overflow-hidden shadow-xl relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40 z-10 flex items-end p-4">
                <div className="text-white">
                  <h3 className="text-lg font-bold">Find Our Restaurant</h3>
                  <p className="text-amber-200 text-sm">G-13 Markaz, Islamabad</p>
                </div>
              </div>
              
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.04148910863!2d67.03027641500078!3d24.8615773512416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e0cdb3fc3c5%3A0x6a2084a2a9182d5d!2sStudent%20Biryani!5e0!3m2!1sen!2s!4v1658234123995!5m2!1sen!2s" 
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div 
                className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl p-4 text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -3 }}
              >
                <h3 className="font-bold text-lg mb-2">Delivery Hotline</h3>
                <p className="text-amber-100 text-sm mb-3">Call us directly for quick delivery orders</p>
                <a 
                  href="tel:+923123456789" 
                  className="inline-block px-4 py-2 bg-white text-amber-800 font-medium rounded-lg hover:bg-amber-100 transition-colors text-sm"
                >
                  <FaPhone className="inline mr-1" /> Call Now
                </a>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl p-4 text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ y: -3 }}
              >
                <h3 className="font-bold text-lg mb-2">Catering Services</h3>
                <p className="text-amber-100 text-sm mb-3">Book our catering for events and gatherings</p>
                <a 
                  href="mailto:catering@karachistudentbiryani.com" 
                  className="inline-block px-4 py-2 bg-white text-amber-800 font-medium rounded-lg hover:bg-amber-100 transition-colors text-sm"
                >
                  <FaEnvelope className="inline mr-1" /> Email Us
                </a>
              </motion.div>
            </div>
            
            {/* Social Media Links */}
            <motion.div 
              className="mt-6 bg-white rounded-xl p-5 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <h3 className="font-bold text-amber-800 mb-3">Follow Us</h3>
              <div className="flex space-x-4">
                {['Facebook', 'Instagram', 'Twitter'].map((platform, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="flex-1 bg-amber-100 text-amber-800 py-2 px-3 rounded-lg text-center text-sm font-medium hover:bg-amber-200 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {platform}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;