'use client';

import { useState } from 'react';
import styles from '@/app/src/components/Contact/Contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setIsSubmitted(true);
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'General Inquiry',
      message: '',
    });
    setIsSubmitted(false);
    setErrorMessage('');
  };

  return (
    <div className={styles.page}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Contact Us</span>
        <h1 className={styles.heroTitle}>We&apos;d Love to Hear From You</h1>
        <p className={styles.heroSubtitle}>
          Have a question, suggestion, or want to collaborate with our team? Send
          us a message and we will get back to you shortly.
        </p>
      </section>

      {/* 2. Contact Info & Form Grid */}
      <section className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: Direct Contact Details */}
          <div>
            <h2 className={styles.infoTitle}>Get in Touch</h2>
            <p className={styles.infoText}>
              Reach out through any of the channels below or fill out the form
              and our support team will respond within 24 hours.
            </p>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <span className={styles.icon}>📍</span>
                <div>
                  <h3 className={styles.cardHeading}>Our Location</h3>
                  <p className={styles.cardDetail}>
                    123 Community Avenue, Suite 400
                    <br />
                    Bhopal, Madhya Pradesh, India
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.icon}>✉️</span>
                <div>
                  <h3 className={styles.cardHeading}>Email Us</h3>
                  <p className={styles.cardDetail}>
                    support@mybrand.com
                    <br />
                    info@mybrand.com
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.icon}>📞</span>
                <div>
                  <h3 className={styles.cardHeading}>Call Us</h3>
                  <p className={styles.cardDetail}>
                    +91 98765 43210
                    <br />
                    Mon – Sat, 10:00 AM – 6:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className={styles.formCard}>
            {isSubmitted ? (
              <div className={styles.successBox}>
                <span className={styles.successIcon}>✅</span>
                <h3 className={styles.successTitle}>
                  Message Sent Successfully!
                </h3>
                <p className={styles.infoText}>
                  Thank you, <strong>{formData.name}</strong>. We have received
                  your message regarding <strong>{formData.subject}</strong> and
                  will reply to <strong>{formData.email}</strong> soon.
                </p>
                <button onClick={handleReset} className={styles.resetBtn}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {errorMessage && (
                  <div className={styles.errorAlert}>{errorMessage}</div>
                )}

                <div className={styles.row}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="name" className={styles.label}>
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="email" className={styles.label}>
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="subject" className={styles.label}>
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Membership & Community">
                      Membership & Community
                    </option>
                    <option value="Contributions & Support">
                      Contributions & Support
                    </option>
                    <option value="Partnership / Collaboration">
                      Partnership / Collaboration
                    </option>
                  </select>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="message" className={styles.label}>
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.textarea}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitBtn}
                >
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Embedded Google Map */}
      <section className={styles.mapSection} aria-label="Office Location Map">
        <div className={styles.mapWrapper}>
          <iframe
            title="Location Map"
            className={styles.mapFrame}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14734.460738728174!2d76.89880364281639!3d22.593491521625808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397d16d049a07e11%3A0xfafab0e267077f72!2sKhategaon%2C%20Madhya%20Pradesh%20455336!5e0!3m2!1sen!2sin!4v1796885160453!5m2!1sen!2sin" 
    
          />
        </div>
      </section>
    </div>
  );
}
