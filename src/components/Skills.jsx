import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Cpu, Zap, Layers } from 'lucide-react';
import MagneticEffect from './MagneticEffect';
import './Skills.css';

const TECH_ICONS = [
  { slug: 'nextdotjs', name: 'Next.js' },
  { slug: 'react', name: 'React' },
  { slug: 'vuedotjs', name: 'Vue.js' },
  { slug: 'vite', name: 'Vite' },
  { slug: 'nodedotjs', name: 'Node.js' },
  { slug: 'typescript', name: 'TypeScript' },
  { slug: 'javascript', name: 'JavaScript' },
  { slug: 'html5', name: 'HTML5' },
  { slug: 'sass', name: 'Sass' },
  { slug: 'tailwindcss', name: 'Tailwind' },
  { slug: 'git', name: 'Git' },
  { slug: 'github', name: 'GitHub' },
  { slug: 'figma', name: 'Figma' },
  { slug: 'framer', name: 'Framer Motion' },
  { slug: 'threedotjs', name: 'Three.js' },
  { slug: 'greensock', name: 'GSAP' }
];

const EXPERTISE = [
  {
    icon: <Code size={24} />,
    title: 'Front-End & UI Development',
    desc: 'Next.js, React, Vue, Angular, TypeScript, JavaScript, Shadcn UI, Material UI, Tailwind CSS'
  },
  {
    icon: <Palette size={24} />,
    title: 'Design & Animation',
    desc: 'Figma, Framer, Adobe Illustrator, GSAP, Framer Motion, interactive UI components'
  },
  {
    icon: <Cpu size={24} />,
    title: 'AI & API Integration',
    desc: 'Anthropic, OpenAI, DeepSeek models, Backend APIs, Nivo charts, Recharts'
  },
  {
    icon: <Zap size={24} />,
    title: 'Performance & Optimization',
    desc: 'Frontend optimization, accessibility, responsive design, scalable solutions'
  },
  {
    icon: <Layers size={24} />,
    title: 'Product Engineering',
    desc: 'End-to-end development, user-centric design, cross-functional team leadership'
  }
];

export default function Skills() {
  return (
    <section className="skills-container" id="skills">
      <div className="skills-inner">
        
        {/* LEFT COLUMN: Title + Tech Grid */}
        <motion.div 
          className="skills-left-col"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="skills-heading-wrap">
            <h3 className="skills-eyebrow">Expertise</h3>
            <h2 className="skills-title metallic-shine">Professional<br/> <span className="highlight">Skills & Expertise</span></h2>
            <div className="title-underline"></div>
          </div>

          <div className="tech-grid">
            {TECH_ICONS.map((icon, i) => (
              <MagneticEffect key={icon.slug} strength={0.4}>
                <motion.div 
                  className="tech-icon-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <img 
                    src={`https://cdn.simpleicons.org/${icon.slug}`} 
                    alt={icon.name}
                    title={icon.name}
                  />
                </motion.div>
              </MagneticEffect>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Expertise Categories */}
        <div className="skills-right-col">
          {EXPERTISE.map((item, index) => (
            <motion.div 
              key={index}
              className="expertise-row"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="expertise-icon-wrap">
                {item.icon}
              </div>
              <div className="expertise-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
