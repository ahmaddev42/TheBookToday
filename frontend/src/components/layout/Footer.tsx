import { Link } from "react-router-dom";
import { Plane, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#003B95] text-white">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '20px' }}>The Book Today</span>
          </div>
          <p className="text-white leading-relaxed" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '20px', color: 'rgb(255, 255, 255)' }}>
            Book flights, hotels & more easily. Your one-stop travel platform.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-3 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 600, fontSize: '16px' }}>Company</h4>
          <ul className="space-y-2 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'rgb(255, 255, 255)' }}>
            <li><Link to="/about-us" className="hover:text-white/80 transition-colors">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-white/80 transition-colors">Careers</Link></li>
            <li><Link to="/blog" className="hover:text-white/80 transition-colors">Blog</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold mb-3 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 600, fontSize: '16px' }}>Services</h4>
          <ul className="space-y-2 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'rgb(255, 255, 255)' }}>
            <li><Link to="/flights" className="hover:text-white/80 transition-colors">Flights</Link></li>
            <li><Link to="/hotels" className="hover:text-white/80 transition-colors">Hotels</Link></li>
            <li><Link to="/car-rentals" className="hover:text-white/80 transition-colors">Car Rentals</Link></li>
            <li><Link to="/transfers" className="hover:text-white/80 transition-colors">Transfers</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-3 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 600, fontSize: '16px' }}>Support</h4>
          <ul className="space-y-2 text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'rgb(255, 255, 255)' }}>
            <li><Link to="/help-center" className="hover:text-white/80 transition-colors">Help Center</Link></li>
            <li><Link to="/contact-us" className="hover:text-white/80 transition-colors">Contact Us</Link></li>
            <li><Link to="/help-center" className="hover:text-white/80 transition-colors">FAQs</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a href="#" className="text-white hover:text-white/80 transition-colors"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="text-white hover:text-white/80 transition-colors"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="text-white hover:text-white/80 transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>
        <p className="text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'rgb(255, 255, 255)' }}>© 2026 The Book Today – All Rights Reserved</p>
      </div>
    </div>
  </footer>
);

export default Footer;
