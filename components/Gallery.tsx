'use client';

import Image from 'next/image';
import ImageCarousel from './ImageCarousel';

export default function Gallery() {
  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    src: `/villa (${i + 1}).jpeg`,
    alt: `90s Villa - Premium accommodation ${i + 1}`,
  }));

  return (
    <section id="gallery" className="section-spacing bg-white">
      <div className="container-narrow">
        <header className="text-center mb-6 sm:mb-8">
          <p className="section-label">Gallery</p>
          <h2 className="section-title mx-auto">Property Photos</h2>
        </header>

        <ImageCarousel />
      </div>
    </section>
  );
}
