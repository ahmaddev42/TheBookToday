import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Plane } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Flights", path: "/flights" },
  { label: "Hotels & Stays", path: "/hotels" },
  { label: "Car Rentals", path: "/car-rentals" },
  { label: "Transfers", path: "/transfers" },
  { label: "Airport Transfers", path: "/airport-transfers" },
  { label: "Destinations", path: "/destinations" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Top Row */}
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-[#003B95] flex items-center justify-center">
              <Plane className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <span className="font-bold text-[#003B95]" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 500, fontSize: '18px', lineHeight: '20px' }}>
              The Book Today
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Button variant="outline" asChild className="text-[#003B95] border-[#003B95] hover:bg-[#003B95] hover:text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              <Link to="/become-host">Become a Host</Link>
            </Button>
            <Button variant="outline" asChild className="text-[#003B95] border-[#003B95] hover:bg-[#003B95] hover:text-white" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild className="bg-[#003B95] text-white hover:bg-[#002F7A]" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              <Link to="/auth?tab=register">Register</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-[#003B95]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Nav Row */}
        <nav className="hidden md:flex items-center justify-center gap-1 lg:gap-2 pb-2 -mt-1 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 lg:px-4 py-1.5 lg:py-2 rounded-md transition-colors whitespace-nowrap
                ${
                  location.pathname === item.path
                    ? "text-[#003B95] bg-[#003B95]/10 font-medium"
                    : "text-gray-700 hover:text-[#003B95] hover:bg-gray-100"
                }`}
              style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-lg transition-colors
                  ${
                    location.pathname === item.path
                      ? "text-[#003B95] bg-[#003B95]/10 font-medium"
                      : "text-gray-700 hover:text-[#003B95] hover:bg-gray-100"
                  }`}
                style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-gray-200" />
            <Link
              to="/become-host"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-medium text-gray-700 hover:text-[#003B95] hover:bg-gray-100"
              style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}
            >
              Become a Host
            </Link>
            <div className="flex gap-2 mt-2">
              <Button variant="outline" className="flex-1 text-[#003B95] border-[#003B95] hover:bg-[#003B95] hover:text-white" asChild style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                <Link to="/auth" onClick={() => setMobileOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button className="flex-1 bg-[#003B95] text-white hover:bg-[#002F7A]" asChild style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                <Link
                  to="/auth?tab=register"
                  onClick={() => setMobileOpen(false)}
                >
                  Register
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
