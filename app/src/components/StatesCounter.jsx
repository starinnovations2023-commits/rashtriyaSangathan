'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './StatesCounter.module.css';

function CounterCard({ target, label, suffix = '+', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const cardRef = useRef(null);

  // Trigger animation only when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Smooth ease-out count animation
  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic formula for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, target, duration]);

  return (
    <div ref={cardRef} className={styles.card}>
      <h3 className={styles.number}>
        {count.toLocaleString()}
        {suffix}
      </h3>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export default function StatsCounter({
  visitors = 225000,
  members = 8450,
  supporters = 3200,
}) {
  const stats = [
    { label: 'Total Visitors', value: visitors, suffix: '+' },
    { label: 'Total Members', value: members, suffix: '+' },
    { label: 'Total Supporters', value: supporters, suffix: '+' },
  ];

  return (
    <section className={styles.section} aria-label="Community Statistics">
      <div className={styles.grid}>
        {stats.map((stat) => (
          <CounterCard
            key={stat.label}
            target={stat.value}
            label={stat.label}
            suffix={stat.suffix}
          />
        ))}
      </div>
    </section>
  );
}
