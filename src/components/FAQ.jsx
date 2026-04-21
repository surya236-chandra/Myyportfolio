import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FAQ.css';

const FAQ_DATA = [
  {
    question: "What is your specialized tech stack?",
    answer: "I specialize in the MERN stack (MongoDB, Express.js, React, Node.js) paired with Next.js for high-performance applications. On the design side, I am an expert in Figma-to-Code workflows."
  },
  {
    question: "What does your typical process look like?",
    answer: "I start with discovery to understand goals, followed by UI/UX design in Figma. Once approved, I move into semantic development and final deployment."
  },
  {
    question: "Are you available for freelance work?",
    answer: "Yes, I am currently open to high-impact freelance projects and long-term contract roles focusing on scalable digital products."
  },
  {
    question: "How do discovery calls work?",
    answer: "These are 30-minute sessions to discuss your scope and timeline. It's a chance to see if our design and engineering styles align."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <button className="faq-question" onClick={onClick} aria-expanded={isOpen}>
        <h3>{question}</h3>
        <span className="faq-icon-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="faq-answer-inner">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ({ onBookClick }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="faq-container" id="expertise">
      <div className="faq-header">
        <span className="faq-eyebrow">Expertise</span>
        <h2 className="faq-title">Help Center</h2>
      </div>

      <div className="faq-main-layout">
        {/* LEFT COLUMN: FAQ Accordion */}
        <div className="faq-left-side">
          <div className="faq-grid">
            {FAQ_DATA.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={activeIndex === index}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: CTA Box */}
        <div className="faq-right-side">
          <motion.div 
            className="faq-cta-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="faq-cta-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <h3 className="faq-cta-title">Have a vision?</h3>
            <p className="faq-cta-text">
              Let’s engineer it together. Bridge the gap between design and development.
            </p>
            <button className="faq-cta-btn" onClick={onBookClick}>
              Book a call
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </button>

            {/* Decorative background visual */}
            <div className="faq-cta-glow"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
