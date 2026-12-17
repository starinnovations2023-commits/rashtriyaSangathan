"use client";

import { useState, useEffect } from "react";

const slidesData = [
  { id: 1, img: "/pics/ABD1.png", caption: "Caption One" },
  { id: 2, img: "/pics/bhim2.jpg", caption: "Caption Two" },
  { id: 3, img: "/pics/bhim3.jpg", caption: "Caption Three" },
];

export default function CarouselComp() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play logic
  useEffect(() => {
    if (isPaused) return; // Hover karne par pause rahega

    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slidesData.length);
    }, 2000); // 3000ms = 3 seconds

    // Cleanup function (memory leak rokne aur timer reset karne ke liye)
    return () => clearInterval(timer);
  }, [slideIndex, isPaused]);

  // Next / Previous controls
  const plusSlides = (n) => {
    setSlideIndex((prev) => {
      let nextIndex = prev + n;
      if (nextIndex >= slidesData.length) return 0;
      if (nextIndex < 0) return slidesData.length - 1;
      return nextIndex;
    });
  };

  // Dot controls
  const currentSlide = (index) => {
    setSlideIndex(index);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}  // Mouse aane par pause
      onMouseLeave={() => setIsPaused(false)} // Mouse hatne par wapas start
      style={{ position: "relative", maxWidth: "800px", margin: "auto" }}
    >
      {/* Active Slide */}
      <div>
        <img
          src={slidesData[slideIndex].img}
          alt={slidesData[slideIndex].caption}
          style={{ width: "100%", display: "block" }}
        />
        <p style={{ textAlign: "center" }}>{slidesData[slideIndex].caption}</p>
      </div>

      {/* Prev / Next Buttons */}
      <button
        onClick={() => plusSlides(-1)}
        style={{ position: "absolute", top: "50%", left: "10px", cursor: "pointer" ,height:'50px',padding:'10px'}}
      >
       &#10094;
      </button>
      <button
        onClick={() => plusSlides(1)}
        style={{ position: "absolute", top: "50%", right: "10px", cursor: "pointer",height:'50px',padding:'10px' }}
      >
        &#10095;
      </button>

      {/* Dots */}
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        {slidesData.map((_, index) => (
          <span
            key={index}
            onClick={() => currentSlide(index)}
            style={{
              height: "15px",
              width: "15px",
              margin: "0 4px",
              backgroundColor: slideIndex === index ? "#333" : "#bbb",
              borderRadius: "50%",
              display: "inline-block",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}
