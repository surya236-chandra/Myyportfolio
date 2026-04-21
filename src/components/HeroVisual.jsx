import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function HeroVisual() {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="hero-visual-minimalist" style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: "1200px" }}>
      
      {/* Very faint background ambient glow to give the right space presence */}
      <div 
        style={{
          position: 'absolute',
          width: '90%',
          height: '90%',
          background: 'radial-gradient(circle, rgba(0, 0, 0, 0.03) 0%, transparent 60%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Centered container for the scaled-up diamond and prism, with interactive mouse tilt */}
      <motion.div 
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          width: '550px', 
          height: '550px', 
          position: 'relative', 
          zIndex: 1,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          cursor: "grab"
        }}
        whileTap={{ cursor: "grabbing", scale: 0.98 }}
      >
        <svg viewBox="0 0 400 400" style={{ width: '100%', height: '100%', overflow: 'visible', filter: 'drop-shadow(0px 30px 40px rgba(0,0,0,0.15))' }}>
          
          <defs>
            {/* High-end PREMIUM TITANIUM/OBSIDIAN gradients for the diamond facets */}
            <linearGradient id="facet-tl" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" /> 
              <stop offset="30%" stopColor="#a1a1aa" /> 
              <stop offset="100%" stopColor="#27272a" /> 
            </linearGradient>
            <linearGradient id="facet-tr" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4d4d8" /> 
              <stop offset="40%" stopColor="#52525b" /> 
              <stop offset="100%" stopColor="#18181b" /> 
            </linearGradient>
            <linearGradient id="facet-bl" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3f3f46" /> 
              <stop offset="100%" stopColor="#09090b" /> 
            </linearGradient>
            <linearGradient id="facet-br" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#18181b" /> 
              <stop offset="100%" stopColor="#000000" /> 
            </linearGradient>

            <filter id="diamond-shadow" x="-50%" y="-20%" width="200%" height="200%">
              <feDropShadow dx="0" dy="35" stdDeviation="25" floodColor="#000" floodOpacity="0.25" />
            </filter>
            
            <filter id="intense-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="30" />
            </filter>
          </defs>

          {/* Minimalist 3D Glass Prism Envelope */}
          <motion.g 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            {/* Elegant frosted glass glow inside the prism (Premium Monochrome) */}
            <defs>
              <linearGradient id="prism-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.05)" />
                <stop offset="100%" stopColor="rgba(0, 0, 0, 0.05)" />
              </linearGradient>
              <linearGradient id="prism-edge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.2)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
              </linearGradient>
            </defs>

            {/* Back Glass Facet */}
            <polygon 
              points="200,20 40,280 360,280"
              fill="url(#prism-glow)"
              stroke="url(#prism-edge)"
              strokeWidth="1.5"
              style={{ backdropFilter: 'blur(10px)' }}
            />
            {/* Bottom Glass Facet */}
            <polygon 
              points="200,380 40,280 360,280"
              fill="rgba(0,0,0,0.03)"
              stroke="url(#prism-edge)"
              strokeWidth="1"
            />
            {/* Center Depth Line */}
            <line x1="200" y1="20" x2="200" y2="380" stroke="url(#prism-edge)" strokeWidth="1" opacity="0.8" />
          </motion.g>

          {/* The Premium Obsidian/Titanium Diamond */}
          <g filter="url(#diamond-shadow)">
            {/* Facets */}
            {/* Top Left Facet - Glaring reflection */}
            <polygon 
              points="200,60 70,200 200,230" 
              fill="url(#facet-tl)" 
              stroke="#ffffff" 
              strokeWidth="0.75" 
            />
            {/* Top Right Facet - Mid metallic sheen */}
            <polygon 
              points="200,60 200,230 330,200" 
              fill="url(#facet-tr)" 
              stroke="#d4d4d8" 
              strokeWidth="0.75" 
            />
            {/* Bottom Left Facet - Dark metal */}
            <polygon 
              points="70,200 200,340 200,230" 
              fill="url(#facet-bl)" 
              stroke="#52525b" 
              strokeWidth="0.5" 
            />
            {/* Bottom Right Facet - Pure obsidian black */}
            <polygon 
              points="330,200 200,230 200,340" 
              fill="url(#facet-br)" 
              stroke="#27272a" 
              strokeWidth="0.5" 
            />
          </g>

          {/* Suble reflective glare on the top */}
          <polygon 
            points="200,60 160,110 200,120 230,90" 
            fill="#ffffff" 
            opacity="0.5" 
            filter="blur(2px)" 
            style={{ mixBlendMode: 'overlay' }}
          />

        </svg>
      </motion.div>

    </div>
  );
}
