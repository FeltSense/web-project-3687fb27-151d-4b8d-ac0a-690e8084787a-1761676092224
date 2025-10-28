export default function Services() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="max-w-3xl mx-auto text-center mb-20">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">
        Your Real Estate Journey
      </h2>
      <p className="text-lg text-slate-600">
        From initial consultation to property management, we guide you through every milestone with expertise and dedication
      </p>
    </div>

    {/* Vertical Timeline */}
    <div className="max-w-4xl mx-auto relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block"></div>

      {/* Timeline Items */}
      <div className="space-y-16">
        {/* Service 1 */}
        <div className="relative">
          <div className="flex items-start gap-8">
            {/* Timeline Dot */}
            <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-blue-600 text-white font-bold text-xl flex-shrink-0 relative z-10 shadow-sm">
              01
            </div>
            
            {/* Content Card */}
            <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  Extensive Property Portfolio
                </h3>
                <div className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  01
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                Access prime real estate opportunities across key US locations. Our curated portfolio features residential, commercial, and mixed-use properties in high-growth markets from coast to coast.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Prime Locations</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Diverse Options</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Investment Grade</span>
              </div>
            </div>
          </div>
        </div>

        {/* Service 2 */}
        <div className="relative">
          <div className="flex items-start gap-8">
            {/* Timeline Dot */}
            <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 text-white font-bold text-xl flex-shrink-0 relative z-10 shadow-sm">
              02
            </div>
            
            {/* Content Card */}
            <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  Licensed Real Estate Professionals
                </h3>
                <div className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-white font-bold flex-shrink-0">
                  02
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our team of experienced, licensed agents brings decades of combined expertise in residential and commercial real estate. We provide personalized guidance backed by deep market knowledge and professional credentials.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Licensed Agents</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Market Experts</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Client-Focused</span>
              </div>
            </div>
          </div>
        </div>

        {/* Service 3 */}
        <div className="relative">
          <div className="flex items-start gap-8">
            {/* Timeline Dot */}
            <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-blue-600 text-white font-bold text-xl flex-shrink-0 relative z-10 shadow-sm">
              03
            </div>
            
            {/* Content Card */}
            <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  Proven Development Track Record
                </h3>
                <div className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  03
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                With numerous successfully completed development projects, we demonstrate consistent delivery and quality execution. Our portfolio showcases transformative developments that enhance communities and deliver strong returns.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Completed Projects</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Quality Delivery</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Strong Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Service 4 */}
        <div className="relative">
          <div className="flex items-start gap-8">
            {/* Timeline Dot */}
            <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-slate-700 text-white font-bold text-xl flex-shrink-0 relative z-10 shadow-sm">
              04
            </div>
            
            {/* Content Card */}
            <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-slate-900">
                  Comprehensive Real Estate Services
                </h3>
                <div className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-white font-bold flex-shrink-0">
                  04
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                From property acquisition and sales to ongoing management, we offer end-to-end real estate solutions. Our integrated approach ensures seamless transitions and continued support throughout your property ownership journey.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Buying & Selling</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Property Management</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Full Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-20">
      <p className="text-slate-600 mb-6">
        Ready to begin your real estate journey with PrimeHaven Realty?
      </p>
      <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-sm">
        Schedule a Consultation
      </button>
    </div>
  </div>
</section>
  );
}