import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './BookingModal.css';

const TIME_SLOTS = [
  "09:00 AM", "10:30 AM", "12:00 PM", 
  "01:30 PM", "03:00 PM", "04:30 PM",
  "06:30 PM", "08:00 PM", "09:30 PM"
];

const WEB3FORMS_ACCESS_KEY = '7f441337-f3b1-439c-9d09-a8eba6fa2972';

export default function BookingModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '', email: '', details: '', date: '', time: ''
  });
  const [step, setStep] = useState(1); // 1 = datetime, 2 = details, 3 = success
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData({ name: '', email: '', details: '', date: '', time: '' });
      setSubmitError('');
      document.body.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = 'auto';
      if (window.lenis) window.lenis.start();
    }
  }, [isOpen]);

  const isTimeSlotDisabled = (timeStr) => {
    if (!formData.date) return false;
    
    // Get local date string 'YYYY-MM-DD' reliably
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const localToday = `${year}-${month}-${day}`;
    
    if (formData.date > localToday) return false;
    if (formData.date < localToday) return true;
    
    // Logic for 'Today': Parse timeStr (e.g., "01:30 PM")
    const parts = timeStr.split(' ');
    if (parts.length < 2) return false;
    
    const [time, modifier] = parts;
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours, 10);
    minutes = parseInt(minutes, 10);
    
    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();

    // Disable if current hour is past the slot hour
    if (currentHours > hours) return true;
    // Disable if same hour but current minutes are past or equal to slot minutes
    if (currentHours === hours && currentMinutes >= minutes) return true;
    
    return false;
  };

  // Clear invalid time selection if date is changed to 'today'
  useEffect(() => {
    if (formData.date && formData.time && isTimeSlotDisabled(formData.time)) {
      setFormData(prev => ({ ...prev, time: '' }));
    }
  }, [formData.date]);

  const getLocalDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleNext = () => {
    if (formData.date && formData.time) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      // Build combined payload
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Booking: ${formData.name} at ${formData.time} on ${formData.date}`,
        from_name: 'Surya Portfolio Booking',
        name: formData.name,
        email: formData.email,
        date: formData.date,
        time: formData.time,
        details: formData.details,
        botcheck: ''
      };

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
        setStep(3);
      } else {
        throw new Error(result?.message || result?.body?.message || 'The booking request could not be sent.');
      }
    } catch (error) {
      console.error("Booking error", error);
      setSubmitError('Booking could not be sent right now. Please email me directly at suryachandra2362000@gmail.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="bm-overlay" data-lenis-prevent>
          <motion.div 
            className="bm-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className="bm-container"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <button className="bm-close" onClick={onClose} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <div className="bm-left">
              <div className="bm-left-inner">
                <div className="bm-avatar">
                  <img src="/images/profile.png" alt="Surya" />
                </div>
                <h2 className="bm-title">Discovery Call</h2>
                <p className="bm-duration"><span className="bm-dot"/> 30 mins</p>
                <div className="bm-divider" />
                <p className="bm-desc">
                  Let's discuss your project, architecture needs, or design challenges. Find a time that works for you below.
                </p>
                <p className="bm-note">
                  Once scheduled, a Google Meet link will be sent to your provided email address.
                </p>
              </div>
            </div>

            <div className="bm-right">
              {step === 1 && (
                <motion.div className="bm-step" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}}>
                  <h3 className="bm-step-title">Select Date & Time</h3>
                  <div className="bm-field">
                    <label>Date</label>
                    <input 
                      type="date" 
                      className="bm-input bm-date-picker"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      min={getLocalDate()}
                    />
                  </div>
                  <div className="bm-field">
                    <label>Available Times (EST)</label>
                    <div className="bm-time-grid">
                      {TIME_SLOTS.map(t => {
                        const isDisabled = isTimeSlotDisabled(t);
                        return (
                          <button 
                            key={t}
                            type="button"
                            className={`bm-time-slot ${formData.time === t ? 'selected' : ''}`}
                            onClick={() => !isDisabled && setFormData({...formData, time: t})}
                            disabled={isDisabled}
                            style={{ 
                              opacity: isDisabled ? 0.3 : 1, 
                              cursor: isDisabled ? 'not-allowed' : 'pointer',
                              textDecoration: isDisabled ? 'line-through' : 'none'
                            }}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="bm-actions right">
                    <button 
                      className="bm-next-btn" 
                      onClick={handleNext}
                      disabled={!formData.date || !formData.time}
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.form className="bm-step" onSubmit={handleSubmit} initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}}>
                  <h3 className="bm-step-title">Your Details</h3>
                  <div className="bm-field">
                    <label>Name</label>
                    <input className="bm-input" required type="text" placeholder="John Doe" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="bm-field">
                    <label>Email</label>
                    <input className="bm-input" required type="email" placeholder="john@example.com" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="bm-field">
                    <label>Project Details (Optional)</label>
                    <textarea className="bm-input" rows="3" placeholder="Briefly describe what you'd like to discuss..." value={formData.details} onChange={e=>setFormData({...formData, details: e.target.value})}></textarea>
                  </div>
                  <div className="bm-actions">
                    <button type="button" className="bm-back-btn" onClick={() => setStep(1)}>Back</button>
                    <button type="submit" className="bm-submit-btn" disabled={isSubmitting}>
                      {isSubmitting ? "Confirming..." : "Confirm Booking"}
                    </button>
                  </div>
                  {submitError && (
                    <p className="bm-error" role="alert">
                      {submitError}{' '}
                      <a href="mailto:suryachandra2362000@gmail.com?subject=Discovery%20Call%20Booking">Send email</a>
                    </p>
                  )}
                </motion.form>
              )}

              {step === 3 && (
                <motion.div className="bm-step bm-success" initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}}>
                  <div className="bm-success-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <h3 className="bm-step-title">Booking Confirmed!</h3>
                  <p className="bm-desc text-center" style={{marginTop: "16px"}}>
                    Your request for <strong>{formData.time}</strong> on <strong>{formData.date}</strong> has been sent to my inbox. I will email you shortly with the meeting link!
                  </p>
                  <button className="bm-next-btn center mt-8" onClick={onClose}>Done</button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
