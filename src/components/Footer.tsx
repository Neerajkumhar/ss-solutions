import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-[#030712] border-t border-slate-900 py-16 text-slate-400">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Description Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <img src="/sslogo.png" className="w-6 h-6 object-contain" alt="SS Solutions Logo" />
              <span className="font-display text-xl font-bold text-white">
                SS Solutions
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-slate-500">
              Engineering the future with precision. Providing end-to-end infrastructure solutions globally.
            </p>
          </div>

          {/* Spacer for spacing */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Link Columns */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-display text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Electrical Engineering
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  IT Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Facility Management
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-display text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-display text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="hover:text-white transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-slate-900 pt-8 flex items-center justify-center">
          <p className="text-[10px] text-slate-650 tracking-wider uppercase font-semibold">
            © 2024 SS Solutions. Engineering the future with precision.
          </p>
        </div>

      </div>
    </footer>
  );
};
