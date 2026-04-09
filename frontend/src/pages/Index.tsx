import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plane, Hotel, Car, ArrowRight, MapPin, Star, Tag } from "lucide-react";

// Unsplash CDN URLs for real images
const heroBg = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=800&fit=crop&q=80";
const dubaiImg = "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=640&h=480&fit=crop&q=80";
const parisImg = "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=640&h=480&fit=crop&q=80";
const newyorkImg = "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=640&h=480&fit=crop&q=80";
const torontoImg = "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=640&h=480&fit=crop&q=80";

const tabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "cars", label: "Cars", icon: Car },
  { id: "transfers", label: "Transfers", icon: ArrowRight },
];

const destinations = [
  { name: "Dubai", img: dubaiImg, price: "From $299", desc: "Experience luxury and innovation in the desert. Visit Burj Khalifa, shop at world-class malls, and enjoy stunning beaches." },
  { name: "Paris", img: parisImg, price: "From $349", desc: "The city of romance and art. Explore the Eiffel Tower, Louvre Museum, and charming cafes along the Seine River." },
  { name: "New York", img: newyorkImg, price: "From $199", desc: "The city that never sleeps. Discover Times Square, Central Park, Statue of Liberty, and Broadway shows." },
  { name: "Toronto", img: torontoImg, price: "From $249", desc: "Canada's vibrant multicultural hub. Visit CN Tower, explore diverse neighborhoods, and enjoy waterfront attractions." },
];

const services = [
  {
    icon: Plane,
    title: "Flights",
    desc: "Find the best flight deals worldwide with competitive prices and a wide selection of airlines. Book your flights with ease and enjoy seamless travel experiences with 24/7 customer support.",
    link: "/flights",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Hotel,
    title: "Hotels",
    desc: "Book stays from luxury resorts to budget-friendly accommodations with top-rated hotels. Enjoy exclusive deals, member discounts, and detailed reviews for the perfect stay.",
    link: "/hotels",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Car,
    title: "Car Rentals",
    desc: "Rent cars at the best prices from leading companies with transparent pricing and no hidden fees. Choose from economy to luxury vehicles with flexible pickup options.",
    link: "/car-rentals",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: ArrowRight,
    title: "Transfers",
    desc: "Seamless airport and city transfers with professional drivers and 24/7 availability. Book private transfers, shared shuttles, or luxury vehicles for stress-free journeys.",
    link: "/transfers",
    gradient: "from-blue-500 to-blue-600",
  },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative min-h-[520px] flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt="Travel destinations"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container mx-auto px-4 py-16 text-center">
          <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4 animate-fade-in" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '48px', lineHeight: '1.2' }}>
            Book Flights, Hotels & More
          </h1>
          <p
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8 animate-fade-in"
            style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '16px', lineHeight: '1.5', animationDelay: "0.1s" }}
          >
            Discover amazing deals on flights, hotels, car rentals and transfers
            worldwide
          </p>

          {/* Search Card */}
          <div
            className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Tabs */}
            <div className="flex gap-1 mb-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors whitespace-nowrap
                    ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
                  style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 500 }}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <Input placeholder="From" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input placeholder="To" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input
                type="date"
                placeholder="Date"
                className="bg-secondary border-0 h-11 lg:h-12"
              />
              <Input
                type="number"
                placeholder="Guests"
                min={1}
                className="bg-secondary border-0 h-11 lg:h-12"
              />
              <Button variant="hero" className="w-full h-11 lg:h-12">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="popular-destinations" className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8 animate-fade-in-down">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-foreground" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '28px' }}>
              Popular Destinations
            </h2>
            <p className="text-muted-foreground mt-1" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '14px' }}>
              Explore trending travel spots
            </p>
            <p className="text-muted-foreground mt-2 max-w-2xl" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: '24px' }}>
              Discover the world's most sought-after destinations with exclusive travel deals. From iconic landmarks to hidden gems, find your perfect getaway.
            </p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/destinations">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
          {destinations.map((d, index) => (
            <Link
              to="/destinations"
              key={d.name}
              className={`group rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow ${
                index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
              } delay-${(index + 1) * 100}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 lg:p-4">
                <div className="flex items-center gap-1 font-semibold text-foreground mb-1" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 600 }}>
                  <MapPin className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-primary" />
                  {d.name}
                </div>
                <p className="text-muted-foreground mb-2 line-clamp-2" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '14px', fontWeight: 400, lineHeight: '20px' }}>{d.desc}</p>
                <p className="text-muted-foreground mt-0.5" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '12px', fontWeight: 400 }}>
                  {d.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-bold text-3xl md:text-4xl text-foreground text-center mb-4 animate-fade-in-down" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '32px' }}>
            Our Services
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto animate-fade-in-down delay-100" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '14px' }}>
            Discover our comprehensive travel solutions designed to make your journey unforgettable
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            {services.map((s, index) => (
              <Link
                to={s.link}
                key={s.title}
                className={`group relative bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 ${
                  index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
                } delay-${(index + 2) * 100}`}
              >
                {/* Gradient Background */}
                <div className="absolute inset-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
                </div>

                {/* Content */}
                <div className="relative p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <s.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 600, fontSize: '20px' }}>
                        {s.title}
                      </h3>
                      <div className="w-12 h-1 bg-gradient-to-r from-primary to-transparent rounded-full group-hover:w-24 transition-all duration-500" />
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '1.6' }}>
                    {s.desc}
                  </p>

                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all duration-300" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 500, fontSize: '14px' }}>
                    <span>Explore Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>

                {/* Decorative Corner Element */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${s.gradient} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-primary rounded-2xl p-8 md:p-12 animate-scale-in delay-200">
          <Tag className="w-10 h-10 text-accent mx-auto mb-4" />
          <h2 className="font-bold text-2xl md:text-3xl text-primary-foreground mb-3" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: '28px' }}>
            Best Travel Deals
          </h2>
          <p className="text-primary-foreground/70 max-w-md mx-auto mb-6" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontWeight: 400, fontSize: '14px' }}>
            Get exclusive discounts on flights, hotels, and vacation packages
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
            View Deals
          </Button>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
