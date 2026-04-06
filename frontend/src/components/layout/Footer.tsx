import { Link } from "react-router-dom";
import { Plane, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              <Plane className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg">The Book Today</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Book flights, hotels & more easily. Your one-stop travel platform.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-display font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">Careers</Link></li>
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">Blog</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/flights" className="hover:text-primary-foreground transition-colors">Flights</Link></li>
            <li><Link to="/hotels" className="hover:text-primary-foreground transition-colors">Hotels</Link></li>
            <li><Link to="/car-rentals" className="hover:text-primary-foreground transition-colors">Car Rentals</Link></li>
            <li><Link to="/transfers" className="hover:text-primary-foreground transition-colors">Transfers</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-display font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">Help Center</Link></li>
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">Contact Us</Link></li>
            <li><Link to="/" className="hover:text-primary-foreground transition-colors">FAQs</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>
        <p className="text-sm text-primary-foreground/50">© 2026 The Book Today – All Rights Reserved</p>
      </div>
    </div>
  </footer>
);

export default Footer;
