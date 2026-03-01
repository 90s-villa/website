import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactItems = [
  { icon: Phone, title: 'Phone', value: '+91 97397 34080', sub: 'Available 24/7' },
  { icon: Mail, title: 'Email', value: 'info@90svilla.com', sub: 'Reply within 2 hours' },
  { icon: MapPin, title: 'Location', value: 'Muttil, Wayanad', sub: 'Central Wayanad District, Kerala' },
  { icon: Clock, title: 'Hours', value: 'Open all year', sub: 'Check-in: 2 PM • Check-out: 11 AM' },
];

export default function Contact() {
  return (
    <section id="contact" className="section-spacing bg-white">
      <div className="container-narrow">
        <header className="text-center mb-8 sm:mb-10">
          <p className="section-label">Contact</p>
          <h2 className="section-title mx-auto">Get in Touch</h2>
        </header>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="p-3 bg-cream rounded text-center">
              <p className="text-charcoal text-xs font-semibold mb-1">Phone</p>
              <a href="tel:+919739734080" className="text-gold text-sm font-medium hover:text-gold-dark">
                +91 97397 34080
              </a>
            </div>
            <div className="p-3 bg-cream rounded text-center">
              <p className="text-charcoal text-xs font-semibold mb-1">Email</p>
              <a href="mailto:info@90svilla.com" className="text-gold text-sm font-medium hover:text-gold-dark">
                info@90svilla.com
              </a>
            </div>
            <div className="p-3 bg-cream rounded text-center">
              <p className="text-charcoal text-xs font-semibold mb-1">Location</p>
              <p className="text-charcoal-light text-xs">Muttil, Wayanad</p>
            </div>
            <div className="p-3 bg-cream rounded text-center">
              <p className="text-charcoal text-xs font-semibold mb-1">Hours</p>
              <p className="text-charcoal-light text-xs">24/7 Available</p>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/919739734080"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2 min-h-[40px] bg-gold hover:bg-gold-dark text-white font-semibold text-sm rounded transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
