import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import BookingModal from './BookingModal';
import './FloatingContact.css';

export default function FloatingContact({ isBookingOpen, onOpenChange }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState(null); // 'book' or 'linkedin'
  const { scrollY } = useScroll();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const footer = document.getElementById('footer');
    if (footer) observer.observe(footer);

    return () => {
      if (footer) observer.unobserve(footer);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50 && !isFooterVisible && !isBookingOpen) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  });

  // Re-sync visibility when footer status changes (e.g. user stops scrolling right on footer)
  useEffect(() => {
    if (isFooterVisible || isBookingOpen) {
      setIsVisible(false);
    } else if (scrollY.get() > 50) {
      setIsVisible(true);
    }
  }, [isFooterVisible]);

  const calendarIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  );

  const linkedInIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );

  // High-performance animation variants
  const pillVariants = {
    collapsed: { width: 44 }, // Match CSS base
    expanded: { width: 150 } // Slightly wider for "Book a Call"
  };

  const textVariants = {
    collapsed: { opacity: 0, scale: 0.8 },
    expanded: { opacity: 1, scale: 1 }
  };

  // Snappy Spring Transition for faster, more responsive movement
  const springTransition = { 
    type: "spring", 
    stiffness: 700, // Increased for speed
    damping: 35,   // Higher damping to control the bounce at high speed
    mass: 0.8      // Slightly lighter for agility
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div 
            className="floating-contact-bar"
            initial={{ y: 100, x: '-50%', opacity: 0 }}
            animate={{ y: 0, x: '-50%', opacity: 1 }}
            exit={{ y: 50, x: '-50%', opacity: 0 }}
            transition={springTransition}
          >
            <div className="fc-inner">
              <motion.button 
                layout
                onClick={() => onOpenChange(true)}
                className="fc-pill fc-pill-black"
                onMouseEnter={() => setHoveredBtn('book')}
                onMouseLeave={() => setHoveredBtn(null)}
                initial="collapsed"
                animate={hoveredBtn === 'book' ? "expanded" : "collapsed"}
                variants={pillVariants}
                transition={springTransition}
                style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                <span className="fc-icon">{calendarIcon}</span>
                <AnimatePresence mode="wait">
                  {hoveredBtn === 'book' && (
                    <motion.span 
                      layout
                      className="fc-text"
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={textVariants}
                      transition={springTransition}
                    >
                      Book a Call
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
    
              <motion.a 
                layout
                href="https://www.linkedin.com/in/surya-chandra-ba35a7245" 
                target="_blank" 
                className="fc-pill fc-pill-white"
                onMouseEnter={() => setHoveredBtn('linkedin')}
                onMouseLeave={() => setHoveredBtn(null)}
                initial="collapsed"
                animate={hoveredBtn === 'linkedin' ? "expanded" : "collapsed"}
                variants={pillVariants}
                transition={springTransition}
              >
                <span className="fc-icon" style={{ color: '#000' }}>{linkedInIcon}</span>
                <AnimatePresence mode="wait">
                  {hoveredBtn === 'linkedin' && (
                    <motion.span 
                      layout
                      className="fc-text"
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={textVariants}
                      transition={springTransition}
                    >
                      LinkedIn
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
