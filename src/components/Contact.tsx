import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-gray-600 text-lg">We&apos;re here to help with your booking</p>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mt-3"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="flex items-start">
              <Phone className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Phone</h3>
                <p className="text-gray-600">+91 98765 43210</p>
                <p className="text-gray-600">Available 24/7</p>
              </div>
            </div>

            <div className="flex items-start">
              <Mail className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Email</h3>
                <p className="text-gray-600">info@90svilla.com</p>
                <p className="text-gray-600">We reply within 2 hours</p>
              </div>
            </div>

            <div className="flex items-start">
              <MapPin className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Location</h3>
                <p className="text-gray-600">Muttil, Wayanad, Kerala</p>
                <p className="text-gray-600">Central Wayanad District</p>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="text-blue-600 mr-4 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Availability</h3>
                <p className="text-gray-600">Open all year round</p>
                <p className="text-gray-600">Check-in: 2:00 PM | Check-out: 11:00 AM</p>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Inquiry</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Message</label>
                <textarea
                  placeholder="Tell us about your inquiry..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
