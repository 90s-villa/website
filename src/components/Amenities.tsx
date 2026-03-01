import {
  Waves,
  Wifi,
  Zap,
  Wind,
  Tv,
  UtensilsCrossed,
  Gamepad2,
  Flame,
  Car,
  Droplet,
  Sun,
  Users,
} from 'lucide-react';

interface Amenity {
  icon: React.ReactNode;
  name: string;
  description: string;
}

const amenities: Amenity[] = [
  {
    icon: <Waves className="w-8 h-8 text-blue-600" />,
    name: 'Private Pool',
    description: 'Exclusive swimming pool for guests',
  },
  {
    icon: <Wifi className="w-8 h-8 text-blue-600" />,
    name: 'High-Speed WiFi',
    description: 'Fast internet connectivity',
  },
  {
    icon: <Wind className="w-8 h-8 text-blue-600" />,
    name: 'Air Conditioning',
    description: 'AC and fan in selected rooms',
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8 text-blue-600" />,
    name: 'Modern Kitchen',
    description: 'Dishwasher, fridge, water dispenser',
  },
  {
    icon: <Tv className="w-8 h-8 text-blue-600" />,
    name: 'Entertainment',
    description: 'TV, OTT platforms (Netflix, Prime, etc.)',
  },
  {
    icon: <Gamepad2 className="w-8 h-8 text-blue-600" />,
    name: 'Games & Recreation',
    description: 'Indoor & outdoor games facility',
  },
  {
    icon: <Flame className="w-8 h-8 text-blue-600" />,
    name: 'Campfire & BBQ',
    description: 'Outdoor entertainment facilities',
  },
  {
    icon: <Car className="w-8 h-8 text-blue-600" />,
    name: 'Parking & EV Charging',
    description: '6-car parking + EV charging point',
  },
  {
    icon: <Zap className="w-8 h-8 text-blue-600" />,
    name: 'Backup Power',
    description: 'Inverter for uninterrupted supply',
  },
  {
    icon: <Droplet className="w-8 h-8 text-blue-600" />,
    name: 'Solar Water Heater',
    description: 'Eco-friendly hot water system',
  },
  {
    icon: <Sun className="w-8 h-8 text-blue-600" />,
    name: 'Central Location',
    description: 'Heart of Wayanad tourism',
  },
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    name: 'Family & Couple Friendly',
    description: 'Welcoming environment for all',
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Amenities &amp; Facilities</h2>
          <p className="text-gray-600 text-lg">Everything you need for a perfect stay</p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mt-3"></div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {amenities.map((amenity, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-4">{amenity.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{amenity.name}</h3>
              <p className="text-gray-600 text-sm">{amenity.description}</p>
            </div>
          ))}
        </div>

        {/* Premium Features Highlight */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Premium Features</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-4 text-lg">✓</span>
                <span className="text-gray-700"><strong>Breakfast:</strong> Included daily for all guests</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-4 text-lg">✓</span>
                <span className="text-gray-700"><strong>Glass Cottage:</strong> Unique transparent design</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-4 text-lg">✓</span>
                <span className="text-gray-700"><strong>Eco-Friendly:</strong> Solar water heating & inverter</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-4 text-lg">✓</span>
                <span className="text-gray-700"><strong>Entertainment:</strong> Games, campfire & BBQ</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose 90s Villa</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-4 text-lg">★</span>
                <span className="text-gray-700"><strong>Privacy:</strong> Private pool & property options</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-4 text-lg">★</span>
                <span className="text-gray-700"><strong>Flexibility:</strong> Multiple room options</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-4 text-lg">★</span>
                <span className="text-gray-700"><strong>Location:</strong> Central Wayanad with easy access</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-4 text-lg">★</span>
                <span className="text-gray-700"><strong>Value:</strong> Premium experience at competitive rates</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
