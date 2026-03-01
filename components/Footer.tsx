import Link from 'next/link';

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#booking', label: 'Book' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-white py-6 sm:py-8">
      <div className="container-narrow">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 text-xs">
          <div>
            <p className="font-semibold mb-1 text-white">90s Villa</p>
            <p className="text-white/70 text-xs">Premium villa stays</p>
          </div>
          <div>
            <p className="font-semibold mb-1 text-white text-xs uppercase">Phone</p>
            <a href="tel:+919739734080" className="text-white/80 hover:text-white text-xs">
              +91 97397 34080
            </a>
          </div>
          <div>
            <p className="font-semibold mb-1 text-white text-xs uppercase">Location</p>
            <p className="text-white/80 text-xs">Muttil, Wayanad</p>
          </div>
          <div>
            <p className="font-semibold mb-1 text-white text-xs uppercase">Hours</p>
            <p className="text-white/80 text-xs">24/7 Available</p>
          </div>
        </div>
        <div className="border-t border-white/20 pt-4 text-center">
          <p className="text-white/60 text-xs">
            © {currentYear} 90s Villa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
