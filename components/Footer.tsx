export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
  {/* Gradient Wave Background */}
  <div className="absolute inset-0 opacity-30">
    <svg className="absolute bottom-0 w-full h-64" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="url(#wave-gradient)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      <defs>
        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="50%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
    </svg>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 py-16">
    {/* Main Footer Content */}
    <div className="grid md:grid-cols-12 gap-12 mb-12">
      {/* Company Info - Larger Column */}
      <div className="md:col-span-4">
        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">PrimeHaven Realty</h3>
        <p className="text-gray-300 mb-6 leading-relaxed">Your trusted partner in finding the perfect property. Excellence in real estate services since 2005.</p>
        <div className="flex space-x-4">
          <a href="#" className="w-10 h-10 bg-slate-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
          </a>
          <a href="#" className="w-10 h-10 bg-slate-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </a>
          <a href="#" className="w-10 h-10 bg-slate-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" className="w-10 h-10 bg-slate-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
        </div>
      </div>

      {/* Quick Links */}
      <div className="md:col-span-2">
        <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
        <ul className="space-y-3">
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Home</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Properties</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">About Us</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Agents</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Contact</a></li>
        </ul>
      </div>

      {/* Services */}
      <div className="md:col-span-3">
        <h4 className="text-lg font-semibold mb-4 text-white">Services</h4>
        <ul className="space-y-3">
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Buy Property</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Sell Property</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Rent Property</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Property Management</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">Investment Consulting</a></li>
        </ul>
      </div>

      {/* Contact Info */}
      <div className="md:col-span-3">
        <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
        <ul className="space-y-3">
          <li className="flex items-start text-gray-300">
            <svg className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>123 Prime Avenue, Suite 500<br/>New York, NY 10001</span>
          </li>
          <li className="flex items-center text-gray-300">
            <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <span>(555) 123-4567</span>
          </li>
          <li className="flex items-center text-gray-300">
            <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <span>info@primehaven.com</span>
          </li>
        </ul>
      </div>
    </div>

    {/* Wave Divider */}
    <div className="relative h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-8"></div>

    {/* Bottom Bar */}
    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      <p className="text-gray-400 text-sm">&copy; 2025 PrimeHaven Realty. All rights reserved.</p>
      <div className="flex space-x-6 text-sm">
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
        <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
      </div>
    </div>
  </div>
</footer>
  );
}