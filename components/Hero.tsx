import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/villa (1).jpeg"
        alt="90s Villa - Premium private pool villa in Wayanad, Kerala"
        fill
        className="object-cover"
        priority
        sizes="100vw"
        quality={90}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 text-center w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <p className="section-label text-gold-light mb-3 sm:mb-4">
          Wayanad, Kerala
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,10vw,5.5rem)] font-normal text-white tracking-tight leading-[1.1] mb-4 sm:mb-6">
          90s Villa
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
          Your exclusive luxury retreat. 3 BHK private pool villa with iconic
          glass cottage in the heart of Muttil, Wayanad.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <Link
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 min-h-[48px] bg-gold hover:bg-gold-light text-white font-semibold text-sm uppercase tracking-wider transition-all duration-200 rounded"
          >
            Reserve Your Stay
          </Link>
          <Link
            href="#rooms"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 min-h-[48px] border-2 border-white/80 text-white hover:bg-white hover:text-charcoal font-semibold text-sm uppercase tracking-wider transition-all duration-200 rounded"
          >
            View Accommodations
          </Link>
        </div>
      </div>

      {/* Scroll indicator - hidden on very small screens */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
        aria-hidden
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center pt-2 animate-bounce">
          <div className="w-1.5 h-2 rounded-full bg-white/70" />
        </div>
      </div>
    </section>
  );
}
