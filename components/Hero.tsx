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
      <div className="relative z-10 text-center w-full max-w-2xl mx-auto px-4 sm:px-6">
        <p className="section-label text-gold-light mb-2 sm:mb-3">
          Wayanad, Kerala
        </p>
        <div className="flex justify-center mb-5 sm:mb-6">
          <Image
            src="/logo.png"
            alt="90s Villa"
            width={120}
            height={120}
            className="h-16 w-auto sm:h-20 object-contain drop-shadow-lg"
          />
        </div>
        <p className="text-sm sm:text-base text-white/90 mx-auto mb-5 sm:mb-6 leading-relaxed">
          Luxury private pool villa with 3 bedrooms and iconic glass cottage.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
          <a
            href="https://wa.me/919739734080"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 min-h-[40px] bg-gold hover:bg-gold-dark text-white font-semibold text-xs sm:text-sm uppercase tracking-wide transition-colors rounded"
          >
            Book
          </a>
          <Link
            href="#gallery"
            className="px-6 py-2 min-h-[40px] border border-white/60 text-white hover:bg-white/10 font-semibold text-xs sm:text-sm uppercase tracking-wide transition-colors rounded"
          >
            Gallery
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
