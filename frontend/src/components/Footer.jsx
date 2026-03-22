import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-40  text-gray-800 py-12 px-6 sm:px-10 lg:px-20 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-left">

          {/* Column 1: Nurtleads Info */}
          <div>
            <h3 className="text-xl font-bold mb-3">NurtureLeads</h3>
            <p className="text-base text-gray-600 leading-relaxed max-w-sm">
              All-in-one platform to capture, nurture, and manage your leads. Grow smarter, not harder.
            </p>
          </div>

          {/* Column 2: Product Links */}
          <div>
            <h4 className="text-lg font-bold mb-3">Product</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/features" className="hover:text-blue-600 transition-colors duration-200">Features</a></li>
              <li><a href="/integrations" className="hover:text-blue-600 transition-colors duration-200">Integrations</a></li>
              <li><a href="/api" className="hover:text-blue-600 transition-colors duration-200">API</a></li>
              <li><a href="/pricing" className="hover:text-blue-600 transition-colors duration-200">Pricing</a></li>
            </ul>
          </div>

          {/* Column 3: Resources Links */}
          <div>
            <h4 className="text-lg font-bold mb-3">Resources</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/help-center" className="hover:text-blue-600 transition-colors duration-200">Help Center</a></li>
              <li><a href="/blog" className="hover:text-blue-600 transition-colors duration-200">Blog</a></li>
              <li><a href="/templates" className="hover:text-blue-600 transition-colors duration-200">Templates</a></li>
              <li><a href="/webinars" className="hover:text-blue-600 transition-colors duration-200">Webinars</a></li>
            </ul>
          </div>

          {/* Column 4: Company Links */}
          <div>
            <h4 className="text-lg font-bold mb-3">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/about" className="hover:text-blue-600 transition-colors duration-200">About</a></li>
              <li><a href="/contact" className="hover:text-blue-600 transition-colors duration-200">Contact</a></li>
              <li><a href="/privacy" className="hover:text-blue-600 transition-colors duration-200">Privacy</a></li>
              <li><a href="/terms" className="hover:text-blue-600 transition-colors duration-200">Terms</a></li>
            </ul>
          </div>
        </div>

        {/* Separator Line */}
        <hr className="my-12 border-gray-200" />

        {/* Bottom Section: Copyright & Policy Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p className="mb-4 sm:mb-0">© 2024 Nurtleads. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="/privacy-policy" className="hover:text-blue-600 transition-colors duration-200">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-blue-600 transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;