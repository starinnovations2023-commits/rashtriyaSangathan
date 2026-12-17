'use client';

import { useState } from 'react';
import styles from '@/app/src/components/Contribute/Contribute.module.css';
import StatsCounter from '@/app/src/components/StatesCounter';

export default function ContributePage() {
  const [mode, setMode] = useState('donate'); // 'donate' | 'volunteer'
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [skillArea, setSkillArea] = useState('Event Organization');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const presetAmounts =[100,200,500,1000,2000,2500];

  const contributionWays = [
    {
      icon: '🤝',
      title: 'Financial Support',
      description:
        'Your contributions directly fund community events, educational resources, and outreach programs.',
    },
    {
      icon: '⏳',
      title: 'Volunteer Your Time',
      description:
        'Join our local drives, mentor newcomers, or help organize workshops and community meetups.',
    },
    {
      icon: '💡',
      title: 'Share Skills & Content',
      description:
        'Contribute articles, technical expertise, design help, or guidance to empower fellow members.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your payment gateway (e.g., Razorpay/Stripe) or backend API here
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setCustomAmount('');
  };

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;

  return (
    <div className={styles.page}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Support Our Mission</span>
        <h1 className={styles.heroTitle}>
          Every Contribution Helps Our Community Grow
        </h1>
        <p className={styles.heroSubtitle}>
          Whether you support us financially, volunteer your time, or share your
          skills, you play a vital role in building something meaningful.
        </p>
      </section>

      {/* 2. Ways to Contribute */}
      <section className={styles.container}>
        <div className={styles.centeredHeader}>
          <h2 className={styles.sectionTitle}>Ways You Can Contribute</h2>
          <p className={styles.subtitle}>
            Choose the way that best fits how you want to get involved.
          </p>
        </div>

        <div className={styles.waysGrid}>
          {contributionWays.map((way) => (
            <div key={way.title} className={styles.wayCard}>
              <span className={styles.wayIcon}>{way.icon}</span>
              <h3 className={styles.wayTitle}>{way.title}</h3>
              <p className={styles.wayText}>{way.description}</p>
            </div>
          ))}
        </div>

        {/* 3. Interactive Contribution Form */}
        <div className={styles.formWrapper}>
          {submitted ? (
            <div className={styles.successBox}>
              <h3 className={styles.successTitle}>
                Thank You for Your Contribution, {name}!
              </h3>
              <p className={styles.subtitle}>
                {mode === 'donate'
                  ? `We have recorded your pledge of ₹${finalAmount.toLocaleString()}. A confirmation has been sent to ${email}.`
                  : `We have received your volunteer application for ${skillArea}. Our team will reach out to ${email} shortly.`}
              </p>
              <button onClick={resetForm} className={styles.resetBtn}>
                Make Another Contribution
              </button>
            </div>
          ) : (
            <>
              {/* Toggle Tabs */}
              <div className={styles.tabs}>
                <button
                  type="button"
                  className={`${styles.tabBtn} ${
                    mode === 'donate' ? styles.activeTab : ''
                  }`}
                  onClick={() => setMode('donate')}
                >
                  Financial Contribution
                </button>
                <button
                  type="button"
                  className={`${styles.tabBtn} ${
                    mode === 'volunteer' ? styles.activeTab : ''
                  }`}
                  onClick={() => setMode('volunteer')}
                >
                  Volunteer / Share Skills
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                {mode === 'donate' ? (
                  <>
                    <label className={styles.label}>Select Amount (INR)</label>
                    <div className={styles.amountGrid}>
                      {presetAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          className={`${styles.amountBtn} ${
                            selectedAmount === amt && !customAmount
                              ? styles.selectedAmount
                              : ''
                          }`}
                          onClick={() => {
                            setSelectedAmount(amt);
                            setCustomAmount('');
                          }}
                        >
                          ₹{amt.toLocaleString()}
                        </button>
                      ))}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>
                        Or Enter Custom Amount (₹)
                      </label>
                      <input
                        type="number"
                        min="50"
                        placeholder="e.g. 1500"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className={styles.input}
                      />
                    </div>
                  </>
                ) : (
                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>
                      How Would You Like to Help?
                    </label>
                    <select
                      value={skillArea}
                      onChange={(e) => setSkillArea(e.target.value)}
                      className={styles.select}
                    >
                      <option value="Event Organization">
                        Event Organization & Volunteering
                      </option>
                      <option value="Mentorship">
                        Community Mentorship
                      </option>
                      <option value="Content & Writing">
                        Content Writing & Media
                      </option>
                      <option value="Web & Tech Support">
                        Web & Technical Support
                      </option>
                    </select>
                  </div>
                )}

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>
                    Message or Note (Optional)
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Share why you're supporting or any specific skills you bring..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={styles.textarea}
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  {mode === 'donate'
                    ? `Contribute ₹${finalAmount.toLocaleString()}`
                    : 'Submit Volunteer Application'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* 4. Community Impact Stats (Reused Component) */}
      <StatsCounter visitors={125000} members={8450} supporters={3200} />
    </div>
  );
}
