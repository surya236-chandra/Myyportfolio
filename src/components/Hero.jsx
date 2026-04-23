import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import MagneticEffect from './MagneticEffect';
import HeroVisual from './HeroVisual';
import BookingModal from './BookingModal';
import TiltCard from './TiltCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Hero({ onBookClick }) {
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    const x = ((clientX - (left + width / 2)) / (width / 2)) * -10;
    const y = ((clientY - (top + height / 2)) / (height / 2)) * -10;
    
    containerRef.current.style.setProperty('--tx', `${x}px`);
    containerRef.current.style.setProperty('--ty', `${y}px`);
  };

  return (
    <div 
      ref={containerRef}
      className="hero-container"
      onMouseMove={handleMouseMove}
    >
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="opportunities-pill" variants={itemVariants}>
          <div className="yellow-dot"></div>
          Open to Opportunities
        </motion.div>

        <motion.h1 className="headline" variants={itemVariants}>
          <span className="metallic-shine">Crafting</span> digital<br/>
          experiences that <span className="yellow-text">inspire.</span>
        </motion.h1>

        <motion.p className="description" variants={itemVariants}>
          <span className="white-text">Design. Develop. Deliver.</span> “I’m a Full Stack Developer | UI/UX Designer focused on building high-performance web apps and transforming complex ideas into fully functional, scalable products.”
        </motion.p>

        <div className="hero-actions">
          <MagneticEffect strength={0.25}>
            <motion.button 
              className="talk-btn"
              variants={itemVariants}
              onClick={() => {
                onBookClick();
                if (window.gtag) {
                  window.gtag('event', 'click_book_call', {
                    'event_category': 'engagement',
                    'event_label': 'Hero CTA'
                  });
                }
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="talk-avatar">
                <img src="/images/profile.png" alt="Your Profile" />
              </div>
              Book a call
            </motion.button>
          </MagneticEffect>

          <MagneticEffect strength={0.15}>
            <motion.a 
              href="/resume.pdf"
              download
              className="cv-btn"
              variants={itemVariants}
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'download_cv', {
                    'event_category': 'engagement',
                    'event_label': 'Hero CV Button'
                  });
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Get CV
            </motion.a>
          </MagneticEffect>
        </div>
      </motion.div>

      <div className="visual-right">
        <HeroVisual />
        <div className="visual-glow"></div>
      </div>

    </div>
  );
}
