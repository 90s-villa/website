export default function BookingForm() {
  return (
    <section id="booking" className="section-spacing bg-gradient-to-b from-cream to-ivory">
      <div className="container-narrow">
        <header className="text-center mb-12 sm:mb-14 md:mb-16">
          <div className="inline-block mb-4">
            <p className="section-label px-3 py-1 rounded-full bg-gold/10 text-gold">Reservations</p>
          </div>
          <h2 className="section-title mx-auto mb-4">Book Your Perfect Stay</h2>
          <p className="section-subtitle mx-auto text-lg">
            Connect with us on WhatsApp for instant availability and bookings
          </p>
        </header>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-white to-cream/30 rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8 sm:p-12 border border-gold/20">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-gold/10 rounded-full mb-4">
                <svg className="w-12 h-12 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-2.668-2.668-5.33-5.33-8.998-2.664-1.334 1.334-2.001 2.001-2.668 1.334-.667-.667-.667-1.334 0-2.001 2.668-2.668 5.33-5.33 8.998 2.664 1.334 1.334 2.001 2.001 2.668 1.334.667-.667.667-1.334 0-2.001zm6.526-6.526C20.138 5.338 18.804 4.004 17.47 4.004c-2.668 0-5.33 2.668-8.998 5.33-3.668 3.002-6.33 5.664-8.998 2.996C-1.196 9.662-1.196 6.994 1.472 4.326 5.14.658 8.808-1.342 12.476.326c3.668 1.668 6.33 4.336 8.998 7.004 1.334 1.334 2.668 2.668 2.668 4.002 0 1.334-1.334 2.668-2.668 4.002z"/>
                </svg>
              </div>
              <p className="text-charcoal-light text-base sm:text-lg mb-6">
                We respond within minutes. Get instant confirmation and special offers!
              </p>
            </div>
            <a
              href="https://wa.me/919739734080"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-8 py-5 min-h-[56px] bg-gradient-to-r from-gold to-gold-dark hover:from-gold-dark hover:to-gold text-white font-bold text-center text-base uppercase tracking-wide rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              💬 Start Chat on WhatsApp
            </a>
            <p className="text-center text-charcoal-light text-sm mt-6">
              Or call us directly on WhatsApp. We&apos;re available 24/7.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
