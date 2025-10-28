export default function Hero() {
  return (
    <section className="bg-white">
  <div className="grid lg:grid-cols-2 min-h-screen">
    {/* Left Side - Image */}
    <div className="relative h-full min-h-[400px] lg:min-h-screen">
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        alt="Luxury residential property"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-900/10"></div>
    </div>

    {/* Right Side - Content */}
    <div className="flex items-center justify-center px-8 py-16 lg:py-24 bg-slate-50">
      <div className="max-w-xl">
        <div className="inline-block px-4 py-1.5 bg-white border border-slate-200 rounded-full mb-6">
          <span className="text-sm font-medium text-slate-700">Premier Real Estate Services</span>
        </div>
        
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Your Gateway to Prime Properties Across America
        </h1>
        
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          PrimeHaven Realty connects you with exceptional residential and commercial properties in the nation's most sought-after locations. Our licensed professionals bring decades of market expertise to every transaction.
        </p>

        <div className="space-y-4 mb-10">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-slate-700">Extensive portfolio spanning prime US metropolitan areas and emerging markets</p>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-slate-700">Experienced team of licensed agents and certified real estate professionals</p>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-slate-700">Proven track record with over 500 completed development projects</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            Browse Properties
          </button>
          <button className="px-8 py-3.5 bg-white text-slate-700 font-semibold rounded-lg hover:bg-slate-100 transition-colors border border-slate-300">
            Schedule Consultation
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-slate-900">2,500+</div>
              <div className="text-sm text-slate-600 mt-1">Properties Listed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">15+</div>
              <div className="text-sm text-slate-600 mt-1">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">98%</div>
              <div className="text-sm text-slate-600 mt-1">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}