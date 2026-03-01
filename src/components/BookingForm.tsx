'use client';

import { useState, useMemo } from 'react';
import { Calendar, Users, Home } from 'lucide-react';

interface BookingState {
  roomType: string;
  guests: number;
  extraBeds: number;
  isPrivate: boolean;
  checkIn: string;
  checkOut: string;
}

const roomRates: Record<string, number> = {
  attached_ac: 5999,
  attached_fan: 5999,
  non_attached: 5499,
  glass_shared: 3999,
  glass_private: 5999,
  full_property: 14999,
  all_four: 18999,
};

const roomDescriptions: Record<string, string> = {
  attached_ac: 'Attached Suite (AC + Fan) - Shared Villa',
  attached_fan: 'Attached Suite (Fan Only) - With Balcony',
  non_attached: 'Non-Attached Suite (AC + Fan)',
  glass_shared: 'Glass Couple Cottage (Shared)',
  glass_private: 'Glass Couple Cottage (Private)',
  full_property: 'Full Property (3 Rooms)',
  all_four: 'All 4 Rooms Package',
};

export default function BookingForm() {
  const [booking, setBooking] = useState<BookingState>({
    roomType: 'attached_ac',
    guests: 2,
    extraBeds: 0,
    isPrivate: false,
    checkIn: '',
    checkOut: '',
  });

  const priceBreakdown = useMemo(() => {
    let total = roomRates[booking.roomType];
    const baseRate = total;

    // Extra guests beyond 2
    let extraGuestCost = 0;
    if (booking.guests > 2 && !['full_property', 'all_four'].includes(booking.roomType)) {
      extraGuestCost = (booking.guests - 2) * 1650;
      total += extraGuestCost;
    }

    // Extra beds
    const extraBedCost = booking.extraBeds * 1650;
    total += extraBedCost;

    // Private property surcharge
    let privateSurcharge = 0;
    if (booking.isPrivate) {
      privateSurcharge = 2000;
      total += privateSurcharge;
    }

    return {
      baseRate,
      extraGuestCost,
      extraBedCost,
      privateSurcharge,
      total,
    };
  }, [booking]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      setBooking((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else if (name === 'guests' || name === 'extraBeds') {
      setBooking((prev) => ({
        ...prev,
        [name]: Math.max(0, parseInt(value) || 0),
      }));
    } else {
      setBooking((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Prepare booking data
    const bookingData = {
      ...booking,
      totalPrice: priceBreakdown.total,
      roomDescription: roomDescriptions[booking.roomType],
    };
    console.log('Booking Data:', bookingData);
    // You can send this to your backend or booking service
    alert(`Booking request for ${roomDescriptions[booking.roomType]}\nTotal: ₹${priceBreakdown.total.toLocaleString()}\n\nPlease contact: +91 98765 43210`);
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Book Your Stay</h2>
          <p className="text-gray-600 text-lg">Select your room and check availability</p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mt-3"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="md:col-span-2 bg-white p-8 rounded-lg shadow-lg">
            {/* Room Type */}
            <div className="mb-6">
              <label className="block text-gray-700 font-bold mb-2">
                <Home className="inline mr-2" size={18} />
                Select Room
              </label>
              <select
                name="roomType"
                value={booking.roomType}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {Object.entries(roomDescriptions).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label} - ₹{roomRates[key].toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            {/* Check-in & Check-out */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  <Calendar className="inline mr-2" size={18} />
                  Check-in
                </label>
                <input
                  type="date"
                  name="checkIn"
                  value={booking.checkIn}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  <Calendar className="inline mr-2" size={18} />
                  Check-out
                </label>
                <input
                  type="date"
                  name="checkOut"
                  value={booking.checkOut}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  <Users className="inline mr-2" size={18} />
                  Number of Guests
                </label>
                <input
                  type="number"
                  name="guests"
                  min="1"
                  max="10"
                  value={booking.guests}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Extra Beds</label>
                <input
                  type="number"
                  name="extraBeds"
                  min="0"
                  max="5"
                  value={booking.extraBeds}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {/* Private Property Checkbox */}
            <div className="mb-6 bg-blue-50 p-4 rounded-lg">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isPrivate"
                  checked={booking.isPrivate}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2"
                />
                <span className="ml-3 text-gray-700 font-semibold">
                  Private Property (Add ₹2,000)
                </span>
              </label>
              <p className="text-gray-600 text-sm mt-2">
                Make your booking completely private and exclusive
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Request Booking
            </button>
          </form>

          {/* Price Breakdown */}
          <div className="bg-gradient-to-b from-blue-50 to-blue-100 p-8 rounded-lg shadow-lg h-fit sticky top-32">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Price Breakdown</h3>

            <div className="space-y-4 mb-6 border-b-2 border-blue-200 pb-6">
              <div className="flex justify-between">
                <span className="text-gray-700">Base Rate:</span>
                <span className="font-semibold">₹{priceBreakdown.baseRate.toLocaleString()}</span>
              </div>

              {priceBreakdown.extraGuestCost > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Extra Guests:</span>
                  <span className="text-green-600 font-semibold">+₹{priceBreakdown.extraGuestCost.toLocaleString()}</span>
                </div>
              )}

              {priceBreakdown.extraBedCost > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Extra Beds:</span>
                  <span className="text-green-600 font-semibold">+₹{priceBreakdown.extraBedCost.toLocaleString()}</span>
                </div>
              )}

              {priceBreakdown.privateSurcharge > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-700">Private Surcharge:</span>
                  <span className="text-green-600 font-semibold">+₹{priceBreakdown.privateSurcharge.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="bg-white p-4 rounded-lg mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Price:</span>
                <span className="text-3xl font-bold text-blue-600">
                  ₹{priceBreakdown.total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-green-100 border border-green-400 text-green-800 p-3 rounded text-sm">
              ✓ Includes breakfast<br/>
              ✓ All taxes included<br/>
              ✓ No hidden charges
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
