import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import './Work.css';

const PROJECTS = [
  {
    id: 5,
    index: '01',
    tag: 'Enterprise SaaS',
    title: 'InventoryPlus',
    description: 'A high-performance inventory management system with real-time analytics and predictive stock tracking.',
    tech: ['React', 'Supabase', 'Recharts'],
    image: '/images/work/inventoryplus.png',
    link: 'https://inventoryplus.vercel.app/dashboard',
    color: '#0ea5e9', // Sky Blue
    featured: true, // Header Card
  },
  {
    id: 1,
    index: '02',
    tag: 'Liquid Experience',
    title: 'DrinkScan',
    description: 'A premium product collection showcase featuring immersive hover effects and liquid design patterns.',
    tech: ['React', 'Framer', 'Liquid.js'],
    image: '/images/work/drinkscan.png',
    link: 'https://drinkscan01.netlify.app/',
    color: '#6366f1', // Indigo
    featured: false,
  },
  {
    id: 2,
    index: '03',
    tag: 'Immersive Travel',
    title: 'TravelingSite',
    description: 'A high-performance travel platform featuring fluid GSAP animations and immersive photography.',
    tech: ['React', 'GSAP', 'Framer'],
    image: '/images/work/treeo.png',
    link: 'https://travelingsite01.netlify.app/',
    color: '#10b981', // Emerald
    featured: false,
  },
  {
    id: 3,
    index: '04',
    tag: 'Enterprise',
    title: 'Edufost Safety',
    description: 'A specialized safety application for meticulous industrial data collection.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    image: '/images/work/edufost.png',
    link: 'https://v0-assessor-application-form.vercel.app/',
    color: '#f59e0b', // Amber
    featured: false,
  },
  {
    id: 4,
    index: '05',
    tag: 'UI/UX + Three.js',
    title: 'Galactic Grid',
    description: 'A futuristic dashboard featuring interactive Three.js backgrounds.',
    tech: ['Three.js', 'Shaders', 'WebGL'],
    image: '/images/work/galactic.png',
    link: 'https://galacticgrid.vercel.app/',
    color: '#a855f7', // Purple
    featured: false,
  },
];

export default function Work() {
  return (
    <section className="work-container" id="work">
      <div className="work-head">
        <motion.div
          className="work-head-left"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="work-eyebrow">Selected Work</p>
          <h2 className="work-title metallic-shine">
            The <span className="work-yellow">Showcase.</span>
          </h2>
        </motion.div>
        
        <motion.p 
          className="work-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          A curated selection of production-grade builds and digital experiments.
        </motion.p>
      </div>

      <div className="work-bento-grid">
        {PROJECTS.map((project, i) => (
          <TiltCard 
            key={project.id} 
            className={`work-bento-card ${project.featured ? 'featured' : ''}`}
            floatDelay={i * 0.2}
            style={{ '--project-color': project.color }}
          >
            <div className="wb-content">
              <div className="wb-image-wrap">
                <img src={project.image} alt={project.title} className="wb-image" />
                <div className="wb-image-overlay" style={{ background: `linear-gradient(to bottom, transparent, ${project.color}15)` }}></div>
              </div>

              <div className="wb-header">
                <span className="wb-index">{project.index}</span>
                <span className="wb-tag" style={{ color: project.color, borderColor: `${project.color}33`, background: `${project.color}08` }}>
                  {project.tag}
                </span>
              </div>

              <div className="wb-body">
                <h3 className="wb-title">{project.title}</h3>
                <p className="wb-desc">{project.description}</p>
              </div>

              <div className="wb-footer">
                <div className="wb-tech-pills">
                  {project.tech.map(t => (
                    <span 
                      key={t} 
                      className="wb-tech-pill"
                      style={{ background: `${project.color}08`, borderColor: `${project.color}15` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="wb-links">
                  <a href={project.link} target="_blank" rel="noreferrer" className="wb-link-btn" style={{ '--btn-color': project.color }}>
                    Explore
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="wb-glow" style={{ background: `radial-gradient(circle at center, ${project.color} 0%, transparent 75%)` }}></div>
          </TiltCard>
        ))}
      </div>

      <motion.div 
        className="work-footer-cta"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <a href="https://github.com/surya236-chandra" target="_blank" rel="noreferrer" className="work-github-btn">
           View Entire Repository on GitHub
        </a>
      </motion.div>
    </section>
  );
}
