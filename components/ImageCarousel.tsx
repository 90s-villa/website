'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    src: `/villa (${i + 1}).jpeg`,
    alt: `90s Villa - Premium accommodation ${i + 1}`,
  }));

  const goToIndex = (idx: number) => {
    setCurrentIndex(idx);
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 8000);
  };

  const goToPrevious = () =>
    goToIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  const goToNext = () => goToIndex((currentIndex + 1) % images.length);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % images.length),
      4500
    );
    return () => clearInterval(interval);
  }, [autoPlay, images.length]);

  return (
    <div
      className="relative w-full aspect-[16/9] min-h-[180px] sm:min-h-[240px] overflow-hidden rounded group bg-cream"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <Image
        src={images[currentIndex].src}
        alt={images[currentIndex].alt}
        fill
        className="object-cover transition-opacity duration-500"
        priority
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1280px"
      />
      <div className="absolute inset-0 bg-black/10" aria-hidden />

      {/* Navigation */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white/70 hover:bg-white text-charcoal rounded-full transition-all sm:opacity-0 sm:group-hover:opacity-100 text-sm"
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white/70 hover:bg-white text-charcoal rounded-full transition-all sm:opacity-0 sm:group-hover:opacity-100 text-sm"
        aria-label="Next"
      >
        ›
      </button>

      {/* Indicators */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToIndex(idx)}
            className={`rounded-full transition-all ${
              idx === currentIndex 
                ? 'bg-gold w-5 h-1' 
                : 'bg-white/40 hover:bg-white/70 w-1.5 h-1'
            }`}
            aria-label={`Image ${idx + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute top-2 right-2 bg-black/40 text-white px-2 py-1 rounded text-xs z-20">
        {currentIndex + 1}/{images.length}
      </div>
    </div>
  );
}
