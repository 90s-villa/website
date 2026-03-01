'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#rooms', label: 'Rooms' },
    { href: '#amenities', label: 'Amenities' },
    { href: '#booking', label: 'Book' },
    { href: '#contact', label: 'Contact' },
  ];

  const navLinkClass = scrolled
    ? 'text-charcoal hover:text-gold'
    : 'text-white/95 hover:text-gold-light';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div
        className={`container-narrow flex justify-between items-center transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-4 sm:py-5'
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex-shrink-0 relative z-[60] flex items-center gap-2"
          aria-label="90s Villa - Home"
        >
          <div className="relative w-10 h-10 sm:w-12 sm:h-12">
            <Image
              src="/logo.png"
              alt=""
              width={48}
              height={48}
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              unoptimized
            />
          </div>
          <span
            className={`hidden sm:block font-serif text-lg font-medium transition-colors ${
              scrolled ? 'text-charcoal' : 'text-white'
            }`}
          >
            90s Villa
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-medium text-[0.9375rem] tracking-wide transition-colors duration-200 py-2 ${navLinkClass}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#booking"
            className="ml-2 px-5 py-2.5 min-h-[44px] flex items-center bg-gold hover:bg-gold-dark text-white font-semibold text-sm rounded transition-colors duration-200"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile menu button - 44px touch target */}
        <button
          className={`lg:hidden p-3 -m-3 min-w-[44px] min-h-[44px] flex items-center justify-center z-[60] transition-colors rounded ${navLinkClass}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-forest transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <nav
          className="flex flex-col pt-24 pb-8 px-6 min-h-screen"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-4 px-1 text-white/90 hover:text-gold-light font-medium text-lg transition-colors border-b border-white/10 min-h-[52px] flex items-center"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#booking"
            className="mt-8 self-start px-8 py-4 min-h-[48px] flex items-center bg-gold hover:bg-gold-dark text-white font-semibold rounded transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
