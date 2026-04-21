import React from 'react';
import { motion } from 'framer-motion';
import ProfileCard from './ProfileCard';
import MagneticEffect from './MagneticEffect';

export default function About() {
  return (
    <motion.section 
      className="about-container" 
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.h2 
        className="about-header metallic-shine"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        MERN Stack Developer & Figma Designer<br/>
        <span className="white-text">transforming ideas into scalable products.</span>
      </motion.h2>

      <div className="about-grid">
        {/* Left Profile Column */}
        <motion.div 
          className="about-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <ProfileCard 
             avatarUrl="/images/profile.png" 
             behindGlowColor="linear-gradient(135deg, rgba(99, 102, 241, 0.7) 0%, rgba(168, 85, 247, 0.7) 33%, rgba(34, 211, 238, 0.7) 66%, rgba(99, 102, 241, 0.7) 100%)"
             behindGlowSize="95%"
          />
          <div className="about-social">
            <MagneticEffect strength={0.3}>
              <a href="https://www.linkedin.com/in/surya-chandra-ba35a7245" target="_blank" rel="noopener noreferrer" className="about-social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#0077B5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </MagneticEffect>
            <MagneticEffect strength={0.3}>
              <a href="https://github.com/surya236-chandra" target="_blank" rel="noopener noreferrer" className="about-social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#181717">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
            </MagneticEffect>
            <MagneticEffect strength={0.3}>
              <a href="mailto:suryachandra2362000@gmail.com" className="about-social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#EA4335">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.573l8.073-6.08c1.618-1.214 3.927-.059 3.927 1.964z"/>
                </svg>
              </a>
            </MagneticEffect>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="about-divider-col"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        >
          <div className="about-divider"></div>
        </motion.div>

        {/* Right Text Column */}
        <div className="about-right">
          {[
            {
              title: "Transforming UI/UX designs into high-performance web apps.",
              p: "As a MERN Stack Developer and Figma Designer, I specialize in creating intuitive designs and implementing them seamlessly using React, Node.js, Express, and MongoDB to build robust full-stack digital products."
            },
            {
              title: "Optimizing performance and engineering scalable solutions.",
              p: "I focus on building applications that not only look great but are architected to scale. From robust backend APIs to lightning-fast frontends, my goal is to deliver exceptional user experiences from end to end."
            },
            {
              title: "Passionate about end-to-end product delivery.",
              p: "My expertise spans the entire product lifecycle. I am highly skilled in taking complex requirements, prototyping them beautifully in Figma, and engineering them into fully functional, production-ready MERN stack applications."
            }
          ].map((block, index) => (
            <motion.div 
              className="about-text-block" 
              key={index}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + (index * 0.2), duration: 0.6 }}
            >
              <h3>{block.title}</h3>
              <p>{block.p}</p>
            </motion.div>
          ))}

          <motion.div 
            className="about-signature"
            initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          >
            Surya Chandra
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
