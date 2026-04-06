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
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Top Row */}
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-primary flex items-center justify-center">
              <Plane className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl lg:text-2xl text-foreground">
              The Book Today
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <Button variant="ghost" asChild className="text-base">
              <Link to="/become-host">Become a Host</Link>
            </Button>
            <Button variant="outline" asChild className="text-base">
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button asChild className="text-base">
              <Link to="/auth?tab=register">Register</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-secondary"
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
              className={`px-3 lg:px-4 py-1.5 lg:py-2 text-sm lg:text-base font-medium rounded-md transition-colors whitespace-nowrap
                ${
                  location.pathname === item.path
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary hover:underline"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 text-base font-medium rounded-lg transition-colors
                  ${
                    location.pathname === item.path
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary hover:underline"
                  }`}
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            <Link
              to="/become-host"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-muted-foreground hover:text-foreground hover:underline"
            >
              Become a Host
            </Link>
            <div className="flex gap-2 mt-2">
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/auth" onClick={() => setMobileOpen(false)}>
                  Sign In
                </Link>
              </Button>
              <Button className="flex-1" asChild>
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
