export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About 90s Villa</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              90s Villa is a beautifully designed 3-bedroom luxury retreat located centrally in
              Muttil, Wayanad. Perfect for families and couples seeking an exclusive getaway.
            </p>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Our property features a private pool, a stunning glass cottage, and shared
              amenities including a state-of-the-art kitchen, entertainment area, indoor &amp;
              outdoor games, and more.
            </p>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">3 Luxury Bedrooms</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">Private Pool &amp; Glass Cottage</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">Centrally Located in Wayanad</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">Family &amp; Couple Friendly</span>
              </div>
            </div>
          </div>

          {/* Right side - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
              <p className="text-gray-700 font-semibold">Bedrooms</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">1</div>
              <p className="text-gray-700 font-semibold">Glass Cottage</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">6</div>
              <p className="text-gray-700 font-semibold">Car Parking</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-lg text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <p className="text-gray-700 font-semibold">Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
