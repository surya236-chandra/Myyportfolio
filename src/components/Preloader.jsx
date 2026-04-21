import React from 'react';
import { motion } from 'framer-motion';
import './Preloader.css';

export default function Preloader() {
  return (
    <motion.div 
      className="preloader-container"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="loader-ring"></div>
      <motion.p 
        className="loader-text"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        INITIALIZING EXPERIENCE
      </motion.p>
    </motion.div>
  );
}
