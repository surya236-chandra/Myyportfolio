import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

import MagneticEffect from './MagneticEffect';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 80);
  });

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Figma', href: '#figma' },
    { name: 'Blog', href: '#blog' },
  ];

  const isExpanded = !isScrolled || isHovered;

  // Toggle mobile menu and lock scroll
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    document.body.style.overflow = !mobileMenuOpen ? 'hidden' : 'unset';
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHovered ? 'hovered' : ''}`}>
        <motion.div 
          layout
          className="nav-inner"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          transition={{ 
            type: "tween", 
            ease: "circOut", 
            duration: 0.4
          }}
        >
          <div className="nav-left">
            <motion.div 
              layout 
              className="avatar"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ cursor: 'pointer' }}
            >
              <img src="/images/profile.png" alt="Surya Chandra Profile" />
            </motion.div>
            <motion.div layout className="name">
              Surya
            </motion.div>
            <AnimatePresence>
              {(isScrolled && !isHovered && !mobileMenuOpen) && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0, x: -10 }}
                  className="nav-dots"
                  transition={{ duration: 0.3 }}
                >
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Menu */}
          <AnimatePresence mode="popLayout">
            {(isExpanded && !mobileMenuOpen) && (
              <motion.div 
                className="nav-menu"
                initial={{ opacity: 0, scaleX: 0.8, x: 20 }}
                animate={{ opacity: 1, scaleX: 1, x: 0 }}
                exit={{ 
                  opacity: 0, 
                  scaleX: 0.5, 
                  x: 30, 
                  filter: "blur(8px)",
                  transition: { duration: 0.2, ease: "circIn" } 
                }}
              >
                <ul>
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <MagneticEffect strength={0.15}>
                        <a href={link.href}>{link.name}</a>
                      </MagneticEffect>
                    </li>
                  ))}
                  <li>
                    <MagneticEffect strength={0.2}>
                      <a href="#contact" className="nav-contact-btn-link">
                        <button className="nav-contact-btn">Contact</button>
                      </a>
                    </MagneticEffect>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Hamburger Trigger */}
          <button 
            className="nav-hamburger-wrap" 
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <div className={`nav-hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </motion.div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu-overlay"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(25px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
          >
            <div className="mm-content">
              <ul className="mm-links">
                {navLinks.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                  >
                    <a href={link.href} onClick={toggleMobileMenu}>{link.name}</a>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <a href="#contact" onClick={toggleMobileMenu} className="mm-contact-btn">
                    Get in touch
                  </a>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
