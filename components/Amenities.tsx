import {
  Waves,
  Wifi,
  Wind,
  UtensilsCrossed,
  Tv,
  Gamepad2,
  Flame,
  Car,
  Zap,
  Droplets,
  MapPin,
  Users,
} from 'lucide-react';

const amenities = [
  { icon: Waves, name: 'Private Pool', desc: 'Exclusive swimming pool' },
  { icon: Wifi, name: 'Wi-Fi', desc: 'High-speed connectivity' },
  { icon: Wind, name: 'Air Conditioning', desc: 'Cool comfort' },
  { icon: UtensilsCrossed, name: 'Kitchen', desc: 'Fully equipped' },
  { icon: Tv, name: 'Entertainment', desc: 'TV & streaming' },
  { icon: Gamepad2, name: 'Games', desc: 'Indoor & outdoor' },
  { icon: Flame, name: 'Campfire & BBQ', desc: 'Outdoor cooking' },
  { icon: Car, name: 'Parking', desc: '6-car spaces, EV charging' },
  { icon: Zap, name: 'Backup Power', desc: 'Inverter support' },
  { icon: Droplets, name: 'Solar Heater', desc: 'Hot water' },
  { icon: MapPin, name: 'Location', desc: 'Central Wayanad' },
  { icon: Users, name: 'Family Friendly', desc: 'All occasions' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="section-spacing bg-cream">
      <div className="container-narrow">
        <header className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="section-label">Facilities</p>
          <h2 className="section-title mx-auto">Amenities</h2>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
          {amenities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-4 bg-white rounded border border-gold/10 hover:border-gold/30 transition-colors text-center">
                <div className="flex justify-center mb-3">
                  <Icon size={24} className="text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-charcoal text-sm mb-1">
                  {item.name}
                </h3>
                <p className="text-charcoal-light text-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
