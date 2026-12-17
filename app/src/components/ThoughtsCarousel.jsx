'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './ThoughtsCarousel.module.css';

export default function ThoughtsCarousel({
  badge = 'समुदाय की आवाज़ें',
  title = 'हमारे सदस्यों के विचार',
  subtitle = 'हमारे सफ़र के बारे में प्रमुख योगदानकर्ताओं, सलाहकारों और समर्थकों के शब्द',
  thoughts = [],
  autoPlay = true,
  interval = 4500,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Touch swipe states
  const [touchStartX, setTouchStartX] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Adjust cards per view based on viewport width
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth <= 640) {
        setCardsPerView(1);
      } else if (window.innerWidth <= 960) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, thoughts.length - cardsPerView);

  // Keep index valid if screen resizes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto-play timer
  useEffect(() => {
    if (!autoPlay || isPaused || isDragging || maxIndex === 0) return;

    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, isDragging, interval, nextSlide, maxIndex]);

  // Mobile Touch Handlers
  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setIsDragging(true);
    setIsPaused(true);
  };

  const handleTouchMove = (e) => {
    if (touchStartX === null) return;
    setDragOffset(e.targetTouches[0].clientX - touchStartX);
  };

  const handleTouchEnd = () => {
    if (touchStartX !== null) {
      if (dragOffset < -50) {
        nextSlide();
      } else if (dragOffset > 50) {
        prevSlide();
      }
    }
    setTouchStartX(null);
    setDragOffset(0);
    setIsDragging(false);
    setIsPaused(false);
  };

  if (!thoughts.length) return null;

  const stepPercentage = 100 / cardsPerView;

  return (
    <section className={styles.section}>
      {/* Top Message Container */}
      <div className={styles.headerContainer}>
        {badge && <span className={styles.badge}>{badge}</span>}
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      {/* Sliding Carousel */}
      <div
        className={styles.carouselWrapper}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {maxIndex > 0 && (
          <button
            className={`${styles.arrow} ${styles.prev}`}
            onClick={prevSlide}
            aria-label="Previous thoughts"
          >
            &#10094;
          </button>
        )}

        <div
          className={styles.viewport}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className={styles.track}
            style={{
              transform: `translateX(calc(-${
                currentIndex * stepPercentage
              }% + ${dragOffset}px))`,
              transition: isDragging
                ? 'none'
                : 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
          >
            {thoughts.map((item, index) => (
              <div className={styles.slideItem} key={item.id || index}>
                <article className={styles.card}>
                  <div>
                    <div className={styles.quoteIcon}>&ldquo;</div>
                    <p className={styles.message}>{item.thought}</p>
                  </div>

                  <div className={styles.person}>
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className={styles.avatar}
                      draggable={false}
                    />
                    <div>
                      <h3 className={styles.name}>{item.name}</h3>
                      <p className={styles.role}>{item.role}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {maxIndex > 0 && (
          <button
            className={`${styles.arrow} ${styles.next}`}
            onClick={nextSlide}
            aria-label="Next thoughts"
          >
            &#10095;
          </button>
        )}
      </div>

      {/* Pagination Dots */}
      {maxIndex > 0 && (
        <div className={styles.dots}>
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`${styles.dot} ${
                currentIndex === idx ? styles.activeDot : ''
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
