import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LoadingAnimation = () => {
  return (
    <motion.div 
      className="fixed inset-0 flex items-center justify-center bg-amber-50 z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <motion.div
        className="text-center"
        initial={{ scale: 0.5 }}
        animate={{ 
          scale: [1, 1.2, 1],
          // rotate: [0, 10, -10, 0]
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <div className="relative">
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            className="text-8xl"
          >
            🍗
          </motion.div>
          
          <motion.div 
            className="absolute -bottom-8 left-0 right-0 text-amber-800 font-bold text-xl"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Cooking Your Biryani...
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-16 w-64 h-2 bg-amber-200 rounded-full overflow-hidden mx-auto"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 3, ease: "linear" }}
        >
          <motion.div 
            className="h-full bg-amber-700"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingAnimation;