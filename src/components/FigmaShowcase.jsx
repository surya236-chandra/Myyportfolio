import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FigmaShowcase.css';

const FigmaShowcase = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const figmaUrl = "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/design/a2EqxoPEPmdCkLEKY0UBmu/Stock-Market-Investment-Dashboard?t=Kfpb0ABAnsxcocl3-0";

  return (
    <motion.section 
      className="figma-section" 
      id="figma"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* ── HEADER (CENTERED) ──────────────────── */}
      <div className="figma-header">
        <p className="figma-eyebrow">Design Case Study</p>
        <h2 className="figma-title metallic-shine">
          Investment <span className="figma-yellow">Dashboard.</span>
        </h2>
        <p className="figma-desc">
          A comprehensive Stock Market Investment Dashboard designed for clarity and performance. 
          Explore the design system and data visualization architecture below.
        </p>
      </div>

      <div className="figma-canvas-container">
        {/* Ambient spectral glow behind the canvas */}
        <div className="figma-bg-glow"></div>

        <AnimatePresence mode="wait">
          {!isLoaded ? (
            <motion.div 
              key="placeholder"
              className="figma-placeholder"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <div className="figma-placeholder-canvas">
                <div className="figma-grid-pattern" />
                
                <div className="figma-placeholder-content">
                  <div className="fp-top-bar">
                    <div className="fp-dot" style={{ background: '#FF6161' }} />
                    <div className="fp-dot" style={{ background: '#FFBD2E' }} />
                    <div className="fp-dot" style={{ background: '#27C93F' }} />
                  </div>
                  
                  <div className="fp-main-area">
                    <div className="fp-sidebar">
                      <div className="fps-item" />
                      <div className="fps-item active" />
                      <div className="fps-item" />
                    </div>
                    <div className="fp-canvas">
                      {/* Floating Spectral Shapes */}
                      <motion.div 
                        className="fp-shape s1" 
                        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.div 
                        className="fp-shape s2" 
                        animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      />
                      <div className="fp-cursor">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#1ABCFE">
                          <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500001 16.8829V0.500001H11.9348L5.65376 12.3673Z" stroke="white"/>
                        </svg>
                        <span className="cursor-label">Surya</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="figma-overlay">
                <motion.button 
                  className="interact-btn spectral-button"
                  onClick={() => setIsLoaded(true)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                   Interact with Prototype
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </motion.button>
                <p className="interact-hint">Click to load the live Figma board</p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="embed"
              className="figma-embed-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <iframe 
                src={figmaUrl} 
                allowFullScreen
                loading="lazy"
                title="Figma Showcase"
              ></iframe>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default FigmaShowcase;
