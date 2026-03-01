import { Check } from 'lucide-react';

interface RoomOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const roomOptions: RoomOption[] = [
  {
    id: 'attached_ac',
    name: 'Attached Suite (AC + Fan)',
    price: 5999,
    description: 'With shared villa amenities',
    features: ['AC & Fan', 'En-suite bathroom', 'Shared pool access', 'Breakfast included', '+₹1,650 per extra guest'],
  },
  {
    id: 'attached_fan',
    name: 'Attached Suite (Fan Only)',
    price: 5999,
    description: 'With private balcony',
    features: ['Ceiling fan', 'Private balcony', 'En-suite bathroom', 'Breakfast included', '+₹1,650 per extra guest'],
  },
  {
    id: 'non_attached',
    name: 'Non-Attached Suite',
    price: 5499,
    description: 'Independent AC + Fan',
    features: ['AC & Fan', 'Independent access', 'Premium location', 'Breakfast included', '+₹1,650 per extra guest'],
    isPopular: true,
  },
  {
    id: 'glass_shared',
    name: 'Glass Couple Cottage',
    price: 3999,
    description: 'Romantic shared property',
    features: ['Panoramic glass walls', 'Couple-friendly', 'Shared amenities', 'Breakfast included', 'Perfect for newlyweds'],
  },
  {
    id: 'glass_private',
    name: 'Glass Cottage (Private)',
    price: 5999,
    description: 'Exclusive couple retreat',
    features: ['Private property', 'Panoramic glass walls', 'All amenities', 'Breakfast included', 'Premium experience'],
  },
  {
    id: 'full_property',
    name: 'Full Property (3 Rooms)',
    price: 14999,
    description: 'Entire villa for your group',
    features: ['All 3 bedrooms', 'Private pool', 'Full kitchen access', 'Games & entertainment', 'Breakfast for all'],
    isPopular: true,
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Rooms &amp; Rates</h2>
          <p className="text-gray-600 text-lg">Premium accommodations for every preference</p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mt-3"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {roomOptions.map((room) => (
            <div
              key={room.id}
              className={`rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 ${
                room.isPopular ? 'ring-2 ring-blue-600 md:scale-105' : ''
              }`}
            >
              {room.isPopular && (
                <div className="bg-blue-600 text-white text-center py-2 font-bold text-sm">
                  MOST POPULAR
                </div>
              )}
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{room.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">₹{room.price.toLocaleString()}</span>
                  <span className="text-gray-600 ml-2">/ 1-2 guests</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 text-sm">
                      <Check size={18} className="text-green-600 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Select Room
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* All Rooms Package */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">All 4 Rooms Package</h3>
          <p className="text-blue-100 mb-6 text-lg">Book the entire property for an unforgettable group experience</p>
          <div className="text-5xl font-bold mb-6">₹18,999</div>
          <p className="text-blue-100 mb-6">Includes all 3 bedrooms + glass cottage | Breakfast for all</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
            Book All Rooms
          </button>
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h4 className="font-bold text-gray-900 mb-4">💎 Special Notes</h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Private property surcharge: ₹2,000 (for single room or full property privacy)</li>
            <li>• Extra beds available: ₹1,650 per bed (ask during booking)</li>
            <li>• All rates include breakfast</li>
            <li>• Additional guests beyond 2: ₹1,650 per guest</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
