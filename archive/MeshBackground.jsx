import React from 'react';
import { motion } from 'framer-motion';
import './MeshBackground.css';

export default function MeshBackground() {
  return (
    <div className="mesh-bg-container">
      {/* Deep Obsidian Base */}
      <div className="mesh-base"></div>
      
      {/* Interactive/Animated Blobs */}
      <motion.div 
        className="mesh-blob mesh-blob-1"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div 
        className="mesh-blob mesh-blob-2"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1.2, 1, 1.1, 1.2],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div 
        className="mesh-blob mesh-blob-3"
        animate={{
          x: [0, 20, -40, 0],
          y: [0, -50, 20, 0],
          scale: [0.9, 1.1, 1, 0.9],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Surface Noise Texture */}
      <div className="mesh-noise"></div>
    </div>
  );
}
