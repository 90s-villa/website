import Image from 'next/image';

export default function Rooms() {
  const rooms = [
    {
      title: 'Standard Room',
      img: '/villa (1).jpeg',
      features: ['Non-attached bathroom', 'AC', 'Fan'],
    },
    {
      title: 'Suite Room',
      img: '/villa (2).jpeg',
      features: ['Attached bathroom', 'AC', 'Fan'],
    },
    {
      title: 'Deluxe Room',
      img: '/villa (3).jpeg',
      features: ['Attached bathroom', 'AC', 'Fan', 'Balcony'],
    },
    {
      title: 'Glass Suite',
      img: '/villa (4).jpeg',
      features: ['Pool frontage', 'AC', 'Fan'],
      status: 'Currently out of service',
    },
  ];

  return (
    <section id="rooms" className="section-spacing bg-white">
      <div className="container-narrow">
        <header className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="section-label">Accommodations</p>
          <h2 className="section-title mx-auto">Rooms</h2>
        </header>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rooms.map((room) => (
            <div key={room.title} className="bg-cream rounded border border-gold/20 hover:border-gold/40 transition-colors overflow-hidden">
              {room.img && (
                <div className="h-32 relative">
                  <Image
                    src={room.img}
                    alt={room.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold text-charcoal mb-3 text-base">
                  {room.title}
                </h3>
                <ul className="space-y-1.5 mb-3">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-gold text-sm mt-0.5">✓</span>
                      <span className="text-charcoal-light text-xs">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                {room.status && (
                  <p className="text-xs text-gold font-medium pt-2 border-t border-gold/20">
                    {room.status}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 sm:mt-8">
          <a
            href="https://wa.me/919739734080"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] bg-gold hover:bg-gold-dark text-white font-semibold text-sm rounded transition-colors"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
