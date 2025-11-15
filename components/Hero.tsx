'use client';

import { useState, useEffect } from 'react';

const slides = [
  {
    image: '/assets/carousel/city_view.webp',
    alt: 'Cityscape View',
  },
  {
    image: '/assets/carousel/Banner-1.webp',
    alt: 'Banner 1',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="main-slider" 
      className="relative w-full" 
      style={{ aspectRatio: '16/9', overflow: 'hidden' }}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 z-0'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              backgroundPosition: '50%',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover'
            }}
          />
        </div>
      ))}
      
      {/* Slider indicators */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center z-30" style={{ gap: '15px' }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className="relative transition-all"
            style={{
              width: index === currentSlide ? '20px' : '20px',
              height: '20px',
              backgroundColor: index === currentSlide ? '#a5228e' : '#fff',
              borderRadius: '50%',
              border: '1px solid #fff',
              cursor: 'pointer'
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white hover:bg-primary-hover transition-all z-30"
        style={{
          backgroundColor: '#a5228e',
          color: '#fff',
          height: '40px',
          lineHeight: '40px',
          width: '40px',
          textAlign: 'center',
          borderRadius: '4px',
          marginTop: '-25px',
          left: '10px'
        }}
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 text-white hover:bg-primary-hover transition-all z-30"
        style={{
          backgroundColor: '#a5228e',
          color: '#fff',
          height: '40px',
          lineHeight: '40px',
          width: '40px',
          textAlign: 'center',
          borderRadius: '4px',
          marginTop: '-25px',
          right: '10px'
        }}
        aria-label="Next slide"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
