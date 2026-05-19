import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookingModal from './BookingModal';
import './Contact.css';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    handle: '@surya236-chandra',
    href: 'https://github.com/surya236-chandra',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'Surya Chandra',
    href: 'https://www.linkedin.com/in/surya-chandra-ba35a7245',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'suryachandra2362000@gmail.com',
    href: 'mailto:suryachandra2362000@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M22 7l-10 7L2 7"/>
      </svg>
    ),
  },
];

const WEB3FORMS_ACCESS_KEY = '7f441337-f3b1-439c-9d09-a8eba6fa2972';

export default function Contact({ onBookClick }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    if (submitError) setSubmitError('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };


  return (
    <>
      {/* ── CONTACT SECTION ───────────────────── */}
      <motion.section
        className="contact-container"
        id="contact"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="contact-inner">
          {/* ── LEFT — CTA TEXT ─────────────────── */}
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="contact-eyebrow">Get In Touch</p>
            <h2 className="contact-title">
              Let's build something
              <br />
              <span className="contact-yellow">great together.</span>
            </h2>
            <div className="contact-underline" />
            <p className="contact-body">
              Whether it's a full product, a web app, or a quick consultation — 
              I'm always open to new ideas and collaborations. Drop me a line.
            </p>

            {/* Social Links */}
            <div className="contact-socials">
              {SOCIAL_LINKS.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-row"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  onClick={() => {
                    if (window.gtag) {
                      window.gtag('event', 'social_click', {
                        'event_category': 'engagement',
                        'event_label': `Social - ${s.name}`
                      });
                    }
                  }}
                  whileHover={{ x: 6 }}
                >
                  <span className="contact-social-icon">{s.icon}</span>
                  <div className="contact-social-text">
                    <span className="contact-social-name">{s.name}</span>
                    <span className="contact-social-handle">{s.handle}</span>
                  </div>
                  <span className="contact-social-arrow">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
                    </svg>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT — FORM ───────────────────── */}
          <motion.div
            className="contact-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact-form-card">
              {/* Corner dots */}
              <span className="cf-dot cf-dot-tl" />
              <span className="cf-dot cf-dot-tr" />
              <span className="cf-dot cf-dot-bl" />
              <span className="cf-dot cf-dot-br" />

              {sent ? (
                <motion.div
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="contact-success-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3>Message Sent!</h3>
                  <p>I'll get back to you within 24 hours.</p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="contact-back-btn" 
                    onClick={() => setSent(false)}
                    style={{
                      marginTop: '24px',
                      padding: '10px 20px',
                      background: 'rgba(0,0,0,0.05)',
                      border: '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <form 
                  className="contact-form"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setIsSubmitting(true);
                    setSubmitError('');
                    const formDataObj = new FormData(e.target);
                    const data = Object.fromEntries(formDataObj.entries());
                    const payload = {
                      access_key: WEB3FORMS_ACCESS_KEY,
                      subject: 'New Portfolio Message!',
                      from_name: 'Surya Portfolio Contact',
                      name: data.name,
                      email: data.email,
                      message: data.message,
                      botcheck: ''
                    };
                    
                    try {
                      const controller = new AbortController();
                      const timeoutId = setTimeout(() => controller.abort(), 10000);

                      const response = await fetch("https://api.web3forms.com/submit", {
                        method: "POST",
                        headers: { 
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(payload),
                        signal: controller.signal
                      });

                      clearTimeout(timeoutId);
                      const result = await response.json().catch(() => null);
                      
                      if (response.ok && result?.success) {
                        setSent(true);
                        setFormData({ name: '', email: '', message: '' });
                        if (window.gtag) {
                          window.gtag('event', 'form_submission', {
                            'event_category': 'contact',
                            'event_label': 'Contact Form Success'
                          });
                        }
                      } else {
                        throw new Error(result?.message || result?.body?.message || 'The message could not be sent.');
                      }
                    } catch (error) {
                      console.error("Form submission error", error);
                      setSubmitError('Message could not be sent right now. Please email me directly at suryachandra2362000@gmail.com.');
                    } finally {
                      setIsSubmitting(false);
                    }
                  }}
                >
                  <p className="cf-label-top">Send a message</p>

                  <div className={`cf-field ${focused === 'name' ? 'cf-focused' : ''}`}>
                    <label htmlFor="cf-name">Your Name</label>
                    <input
                      id="cf-name"
                      type="text"
                      name="name"
                      placeholder="Surya Chandra"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      required
                    />
                  </div>

                  <div className={`cf-field ${focused === 'email' ? 'cf-focused' : ''}`}>
                    <label htmlFor="cf-email">Email Address</label>
                    <input
                      id="cf-email"
                      type="email"
                      name="email"
                      placeholder="hello@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      required
                    />
                  </div>

                  <div className={`cf-field cf-field-ta ${focused === 'message' ? 'cf-focused' : ''}`}>
                    <label htmlFor="cf-message">Message</label>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows="5"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="cf-submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>
                      </svg>
                    )}
                  </motion.button>
                  {submitError && (
                    <p className="cf-error" role="alert">
                      {submitError}{' '}
                      <a href="mailto:suryachandra2362000@gmail.com?subject=Portfolio%20Message">Send email</a>
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ── FOOTER ────────────────────────────── */}
      <footer className="footer" id="footer">
        
        {/* Animated Background Glows */}
        <div className="footer-bg-glows">
          <div className="f-glow g1" />
          <div className="f-glow g2" />
        </div>

        {/* ── BIG HEADLINE ─────────────────────── */}
        <div className="footer-hero">
          <motion.div
            className="footer-hero-inner"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.5, ease: 'easeOut' }} /* Slower, Cinematic duration */
          >
            <h2 className="footer-headline metallic-shine">
              <span className="fh-white">Let's create</span>
              <span className="fh-muted">incredible work together.</span>
            </h2>
          </motion.div>
        </div>

        {/* ── MASSIVE IMPACT NAME ──────────────── */}
        <div className="footer-impact-name-container">
          <motion.h1 
            className="footer-impact-name"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: 'easeOut', delay: 0.2 }}
          >
            SURYA
          </motion.h1>
        </div>

        {/* ── DIVIDER ─────────────────────────── */}
        <div className="footer-rule" />

        {/* ── INFO ROW ─────────────────────────── */}
        <motion.div
          className="footer-info-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }} /* Slower reveal */
        >
          {/* Email */}
          <div className="fi-col">
            <p className="fi-label">Email</p>
            <a href="mailto:suryachandra2362000@gmail.com" className="fi-value fi-email">
              suryachandra2362000@gmail.com
            </a>
          </div>

          {/* Book a Call */}
          <div className="fi-col fi-col-center">
            <p className="fi-label">Book a Call</p>
            <button
              onClick={onBookClick}
              className="fi-book-btn"
            >
              <span className="fi-book-dot" />
              Book Now
            </button>
          </div>

          {/* Social */}
          <div className="fi-col fi-col-right">
            <p className="fi-label">Social</p>
            <div className="fi-socials">
              {/* Mail */}
              <a href="mailto:suryachandra2362000@gmail.com" className="fi-social-btn" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/surya-chandra-ba35a7245" target="_blank" rel="noreferrer" className="fi-social-btn" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              {/* GitHub */}
              <a href="https://github.com/surya236-chandra" target="_blank" rel="noreferrer" className="fi-social-btn" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── BOTTOM BAR ───────────────────────── */}
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Surya Chandra. All rights reserved.</span>
          <span className="footer-avail">
            <span className="footer-avail-dot" />
            Available for work
          </span>
        </div>

      </footer>
    </>
  );
}
