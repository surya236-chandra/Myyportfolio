import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoLoop from './components/LogoLoop'
import About from './components/About'
import Work from './components/Work'
import Blog from './components/Blog'
import Skills from './components/Skills'
import Contact from './components/Contact'
import FigmaShowcase from './components/FigmaShowcase'
import AuroraBackground from './components/AuroraBackground'
import FAQ from './components/FAQ'
import BookingModal from './components/BookingModal'
import FloatingContact from './components/FloatingContact'

// Logos matching the user's stack (Professional brand icons)
const TECH_STACK = [
  { name: "Next.js", slug: "nextdotjs" },
  { name: "React", slug: "react" },
  { name: "Figma", slug: "figma" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Vite", slug: "vite" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Framer Motion", slug: "framer" },
  { name: "TypeScript", slug: "typescript" }
];

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium smooth easing curve
      direction: 'vertical', 
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Clean up lenis on unmount
    return () => {
      lenis.destroy();
      window.lenis = null;
    }
  }, []);

  return (
    <>
      {/* High-performance Background */}
      <AuroraBackground />

      {/* Decorative Lines */}
      <div className="grid-lines">
        <div className="grid-lines-wrapper">
          <div className="grid-line-left"></div>
          <div className="grid-line-right"></div>
        </div>
      </div>

      <Navbar />
      <Hero onBookClick={() => setIsBookingOpen(true)} />

      {/* Tech Stack Grid Box */}
      <div className="tech-stack-container">
        {/* Horizontal Lines */}
        <div className="tech-stack-divider" style={{ top: 0 }}></div>
        <div className="tech-stack-divider" style={{ bottom: 0 }}></div>

        {/* Main Scrolling Content */}
        <div className="tech-stack-inner">
          <LogoLoop
            logos={TECH_STACK}
            speed={50}
            pauseOnHover={true}
            fadeOut={true}
            scaleOnHover={true}
          />
        </div>
      </div>

      <About />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Work />
      <div className="section-divider" />
      <Blog />
      <div className="section-divider" />
      <FigmaShowcase />
      <div className="section-divider" />
      <FAQ onBookClick={() => setIsBookingOpen(true)} />
      <div className="section-divider" />
      <Contact onBookClick={() => setIsBookingOpen(true)} />
      <FloatingContact isBookingOpen={isBookingOpen} onOpenChange={setIsBookingOpen} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  )
}

export default App
