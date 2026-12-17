'use client';

import { useState, useEffect, useCallback } from 'react';
import styles from './Carousel.module.css';

export default function Carousel({
  slides = [],
  autoPlay = true,
  interval = 4000,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!autoPlay || isPaused || slides.length <= 1) return;

    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, nextSlide, slides.length]);

  if (!slides.length) return null;

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
    >
      {/* Sliding Track */}
      <div
        className={styles.track}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div className={styles.slide} key={slide.id || index}>
            <img
              src={slide.image}
              alt={slide.title || `Slide ${index + 1}`}
              className={styles.image}
            />
            {(slide.title || slide.description) && (
              <div className={styles.caption}>
                {slide.title && <h2 className={styles.title}>{slide.title}</h2>}
                {slide.description && (
                  <p className={styles.description}>{slide.description}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Left & Right Controls */}
      {slides.length > 1 && (
        <>
          <button
            className={`${styles.arrow} ${styles.prev}`}
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            &#10094;
          </button>
          <button
            className={`${styles.arrow} ${styles.next}`}
            onClick={nextSlide}
            aria-label="Next slide"
          >
            &#10095;
          </button>

          {/* Bottom Dots */}
          <div className={styles.dots}>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`${styles.dot} ${
                  currentIndex === index ? styles.activeDot : ''
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
