import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MapPin, Sparkles, User, MessageSquare, Tag, Phone } from 'lucide-react';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Form Validation Rule Check
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus('loading');
    setStatusMessage('');

    try {
      /* 
        NOTE FOR EMAILJS INTEGRATION:
        Uncomment and replace with your EmailJS credentials in a .env file:
        
        import emailjs from '@emailjs/browser';
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );
      */

      // Simulated network request for demo/testing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully. I will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage('Oops! Something went wrong while sending your message. Please try again later.');
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">07. REACH OUT</span>
          <h2 className="section-title">
            Let's <span className="gradient-text">Talk</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        <div className="contact-grid">
          {/* Left Column: Contact Details Card */}
          <motion.div
            className="contact-info-card glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-info-header">
              <Sparkles size={24} className="info-icon" />
              <h3>Let's build something amazing together.</h3>
              <p>
                I am currently looking for full-stack software development & support engineering opportunities. Whether you have a job opportunity or project inquiry — feel free to reach out!
              </p>
            </div>

            <div className="contact-details-list">
              <div className="detail-item">
                <div className="detail-icon-box">
                  <User size={20} />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Name</span>
                  <span className="detail-value">Harikrishnan V</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon-box">
                  <Mail size={20} />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Email</span>
                  <a href="mailto:harikrishnanv9361@gmail.com" className="detail-value highlight-cyan" style={{ textDecoration: 'none' }}>
                    harikrishnanv9361@gmail.com
                  </a>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon-box">
                  <Phone size={20} />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Phone</span>
                  <a href="tel:+919361898726" className="detail-value" style={{ textDecoration: 'none', color: 'var(--text-primary)' }}>
                    +91-9361898726
                  </a>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon-box">
                  <MapPin size={20} />
                </div>
                <div className="detail-text">
                  <span className="detail-label">Location</span>
                  <span className="detail-value highlight-emerald">Bangalore, India</span>
                </div>
              </div>
            </div>

            <div className="contact-card-footer">
              <span className="footer-status-pill">
                <span className="pulse-dot" />
                <span>Fast Response Guaranteed</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="contact-form-wrapper glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Status Alert Banners */}
            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  className="status-banner banner-success"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <CheckCircle2 size={20} />
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  className="status-banner banner-error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <AlertCircle size={20} />
                  <span>{statusMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  <User size={16} />
                  <span>Name</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Full Name"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <Mail size={16} />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              {/* Subject Field */}
              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  <Tag size={16} />
                  <span>Subject</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Developer Opportunity / Project Inquiry"
                  className={`form-input ${errors.subject ? 'input-error' : ''}`}
                />
                {errors.subject && <span className="error-text">{errors.subject}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  <MessageSquare size={16} />
                  <span>Message</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Harikrishnan, I reviewed your portfolio and would like to discuss..."
                  className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                />
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary submit-btn"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="spinner" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
