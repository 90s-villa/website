export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">90s Villa</h3>
            <p className="text-gray-300 text-sm">
              A premium 3 BHK private pool villa with a glass cottage in Muttil, Wayanad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#rooms" className="hover:text-white transition">Rooms</a></li>
              <li><a href="#amenities" className="hover:text-white transition">Amenities</a></li>
              <li><a href="#booking" className="hover:text-white transition">Book Now</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-300 text-sm mb-2">Phone: +91 98765 43210</p>
            <p className="text-gray-300 text-sm mb-2">Email: info@90svilla.com</p>
            <p className="text-gray-300 text-sm">Muttil, Wayanad, Kerala</p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <p className="text-gray-300 text-sm">Available 24/7</p>
            <p className="text-gray-300 text-sm mt-2">We accept bookings year-round</p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} 90s Villa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
