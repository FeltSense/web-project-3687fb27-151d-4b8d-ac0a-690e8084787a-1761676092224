export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">
        Trusted by Homeowners & Investors
      </h2>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        Hear from clients who found their perfect property with PrimeHaven Realty
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Testimonial 1 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "PrimeHaven helped us find our dream home in just three weeks. Their market knowledge and negotiation skills saved us $25,000 on the purchase price. Couldn't be happier!"
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            MJ
          </div>
          <div>
            <p className="font-semibold text-slate-900">Michael Johnson</p>
            <p className="text-sm text-slate-600">First-Time Homebuyer</p>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "Sold our property 15% above asking price within 10 days. Their staging recommendations and marketing strategy were exceptional. True professionals from start to finish."
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            SC
          </div>
          <div>
            <p className="font-semibold text-slate-900">Sarah Chen</p>
            <p className="text-sm text-slate-600">Property Seller</p>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "As an investor, I've worked with many agencies. PrimeHaven's data-driven approach and ROI analysis helped me acquire three rental properties with strong cash flow potential."
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            DM
          </div>
          <div>
            <p className="font-semibold text-slate-900">David Martinez</p>
            <p className="text-sm text-slate-600">Real Estate Investor</p>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "Relocating from out of state was stressful, but PrimeHaven made it seamless. Virtual tours, neighborhood insights, and handling all paperwork remotely—absolutely outstanding service."
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            EP
          </div>
          <div>
            <p className="font-semibold text-slate-900">Emily Patterson</p>
            <p className="text-sm text-slate-600">Corporate Relocation</p>
          </div>
        </div>
      </div>

      {/* Testimonial 5 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "Their luxury property expertise is unmatched. Found us a waterfront estate that wasn't even listed publicly. Discreet, professional, and incredibly well-connected."
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            RT
          </div>
          <div>
            <p className="font-semibold text-slate-900">Robert Thompson</p>
            <p className="text-sm text-slate-600">Luxury Home Buyer</p>
          </div>
        </div>
      </div>

      {/* Testimonial 6 */}
      <div className="bg-slate-50 rounded-lg p-8 shadow-sm border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="flex text-blue-600">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-slate-700 mb-6 leading-relaxed">
          "Downsizing after retirement was emotional, but PrimeHaven handled everything with care and respect. They found us the perfect condo and managed every detail of the transition."
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-slate-700 font-semibold text-lg mr-4">
            LW
          </div>
          <div>
            <p className="font-semibold text-slate-900">Linda Williams</p>
            <p className="text-sm text-slate-600">Downsizing Client</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}