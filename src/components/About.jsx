import React from 'react';
import { motion } from 'framer-motion';
import { FaUtensils, FaStar, FaLeaf, FaHistory, FaHeart, FaAward } from 'react-icons/fa';

const About = () => {
  // Animation variants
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
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  const statsVariants = {
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const timelineDotVariants = {
    hidden: { scale: 0 },
    visible: { 
      scale: 1,
      transition: { duration: 0.4 }
    }
  };

  const timelineItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  const timelineItemRightVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-gradient-to-b from-amber-50 to-white">
      {/* Animated background elements */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div 
          className="absolute top-20 left-10 w-40 h-40 rounded-full bg-amber-200/30 blur-xl"
          variants={itemVariants}
        />
        <motion.div 
          className="absolute bottom-10 right-20 w-60 h-60 rounded-full bg-amber-300/20 blur-xl"
          variants={itemVariants}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-amber-400/20 blur-xl"
          variants={itemVariants}
        />
      </motion.div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            <span className="inline-block bg-gradient-to-r from-amber-700 to-amber-500 text-transparent bg-clip-text">
              Our Biryani Story
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-700 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto">
            From humble beginnings to becoming Islamabad's favorite biryani spot
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image section with animations */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl w-full h-96 lg:h-[500px] overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 to-transparent"></div>
              </div>
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl w-3/4 border border-amber-100"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                whileHover={{ 
                  rotate: 1,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
              >
                <div className="flex items-center">
                  <div className="mr-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                      <FaStar className="text-white text-xl" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">5000+</h3>
                    <p className="text-amber-700 font-medium">Happy Customers Monthly</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Floating spice elements */}
              <motion.div 
                className="absolute -top-6 -left-6 w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-lg"
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="text-2xl">🌶️</span>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Content section */}
          <motion.div 
            className="lg:w-1/2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3 
              className="text-3xl font-bold mb-6 text-amber-800"
              variants={itemVariants}
            >
              Authentic Karachi Flavors in the Heart of Islamabad
            </motion.h3>
            
            <motion.p 
              className="text-lg leading-relaxed mb-8 text-amber-900"
              variants={itemVariants}
            >
              Karachi Student Biryani brings the authentic taste of Karachi to Islamabad. 
              Founded in 2010 by culinary expert Hassan Raza, our restaurant started as a 
              small stall serving university students and has grown into a beloved local institution.
            </motion.p>
            
            <motion.div 
              className="mb-8 bg-amber-50 p-6 rounded-2xl border border-amber-100"
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
            >
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                    <FaUtensils className="text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-amber-800 mb-2">Traditional Recipes</h4>
                  <p className="text-amber-700">
                    Our secret spice blends and cooking techniques have been handed down through 
                    generations, preserving the authentic Karachi biryani experience.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="mb-8 bg-amber-50 p-6 rounded-2xl border border-amber-100"
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
            >
              <div className="flex items-start">
                <div className="mr-4 mt-1">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                    <FaLeaf className="text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-amber-800 mb-2">Quality Ingredients</h4>
                  <p className="text-amber-700">
                    We source only the freshest local ingredients and premium imported spices to 
                    ensure every dish meets our high standards of quality and flavor.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-4 mt-10"
              variants={containerVariants}
            >
              <motion.div 
                className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl p-6 text-white"
                variants={itemVariants}
                whileHover="hover"
                // variants={statsVariants}
              >
                <div className="flex items-center">
                  <FaHistory className="text-2xl mr-3" />
                  <h4 className="font-bold text-lg">13+ Years</h4>
                </div>
                <p className="mt-2 text-amber-100 font-medium">Of culinary excellence</p>
              </motion.div>
              
              <motion.div 
                className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl p-6 text-white"
                variants={itemVariants}
                whileHover="hover"
                // variants={statsVariants}
              >
                <div className="flex items-center">
                  <FaHeart className="text-2xl mr-3" />
                  <h4 className="font-bold text-lg">Family Recipe</h4>
                </div>
                <p className="mt-2 text-amber-100 font-medium">Passed down 3 generations</p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="mt-8"
              variants={itemVariants}
            >
              <motion.button 
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-700 text-white rounded-full font-bold flex items-center text-lg shadow-lg"
                whileHover={{ 
                  scale: 1.05,
                  background: "linear-gradient(to right, #f59e0b, #b45309)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Our Restaurant
                <svg className="ml-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Timeline section */}
        <motion.div 
          className="mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-amber-900">
            <span className="inline-block bg-gradient-to-r from-amber-700 to-amber-500 text-transparent bg-clip-text">
              Our Journey
            </span>
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-amber-300 to-amber-500 z-0 rounded-full"></div>
            
            <div className="relative z-10">
              {/* Timeline item 1 */}
              <div className="flex flex-col md:flex-row mb-16">
                <div className="w-full md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg border-l-4 md:border-l-0 md:border-r-4 border-amber-500"
                    variants={timelineItemVariants}
                  >
                    <div className="flex items-center md:justify-end">
                      <FaHistory className="text-amber-600 mr-2 text-xl" />
                      <h4 className="font-bold text-xl text-amber-800">2010</h4>
                    </div>
                    <p className="mt-2 text-amber-700">Started as a small food stall near Quaid-e-Azam University</p>
                  </motion.div>
                </div>
                <div className="hidden md:flex w-1/2 justify-center">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="md:hidden flex justify-center my-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="w-full md:w-1/2"></div>
              </div>
              
              {/* Timeline item 2 */}
              <div className="flex flex-col md:flex-row mb-16">
                <div className="w-full md:w-1/2"></div>
                <div className="hidden md:flex w-1/2 justify-center">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="md:hidden flex justify-center my-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="w-full md:w-1/2 md:pl-12">
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-amber-500"
                    variants={timelineItemRightVariants}
                  >
                    <div className="flex items-center">
                      <FaUtensils className="text-amber-600 mr-2 text-xl" />
                      <h4 className="font-bold text-xl text-amber-800">2014</h4>
                    </div>
                    <p className="mt-2 text-amber-700">Opened our first restaurant location in F-7 Markaz</p>
                  </motion.div>
                </div>
              </div>
              
              {/* Timeline item 3 */}
              <div className="flex flex-col md:flex-row mb-16">
                <div className="w-full md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg border-l-4 md:border-l-0 md:border-r-4 border-amber-500"
                    variants={timelineItemVariants}
                  >
                    <div className="flex items-center md:justify-end">
                      <FaAward className="text-amber-600 mr-2 text-xl" />
                      <h4 className="font-bold text-xl text-amber-800">2020</h4>
                    </div>
                    <p className="mt-2 text-amber-700">Featured in "Top 10 Biryani Spots in Pakistan" by Food Magazine</p>
                  </motion.div>
                </div>
                <div className="hidden md:flex w-1/2 justify-center">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="md:hidden flex justify-center my-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="w-full md:w-1/2"></div>
              </div>
              
              {/* Timeline item 4 */}
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/2"></div>
                <div className="hidden md:flex w-1/2 justify-center">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="md:hidden flex justify-center my-4">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 border-4 border-white shadow-lg flex items-center justify-center"
                    variants={timelineDotVariants}
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </motion.div>
                </div>
                <div className="w-full md:w-1/2 md:pl-12">
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-amber-500"
                    variants={timelineItemRightVariants}
                  >
                    <div className="flex items-center">
                      <FaStar className="text-amber-600 mr-2 text-xl" />
                      <h4 className="font-bold text-xl text-amber-800">2023</h4>
                    </div>
                    <p className="mt-2 text-amber-700">Expanded to 3 locations across Islamabad with home delivery service</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;