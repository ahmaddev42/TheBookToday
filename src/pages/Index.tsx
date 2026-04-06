import { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plane, Hotel, Car, ArrowRight, MapPin, Star, Tag } from "lucide-react";
import { FaPlane, FaHotel, FaCar, FaArrowRight } from "react-icons/fa";
import heroBg from "@/assets/hero-bg.jpg";
import dubaiImg from "@/assets/dubai.jpg";
import parisImg from "@/assets/paris.jpg";
import newyorkImg from "@/assets/newyork.jpg";
import torontoImg from "@/assets/toronto.jpg";

const tabs = [
  { id: "flights", label: "Flights", icon: Plane },
  { id: "hotels", label: "Hotels", icon: Hotel },
  { id: "cars", label: "Cars", icon: Car },
  { id: "transfers", label: "Transfers", icon: ArrowRight },
];

const destinations = [
  { name: "Dubai", img: dubaiImg, price: "From $299" },
  { name: "Paris", img: parisImg, price: "From $349" },
  { name: "New York", img: newyorkImg, price: "From $199" },
  { name: "Toronto", img: torontoImg, price: "From $249" },
];

const services = [
  {
    icon: FaPlane,
    title: "Flights",
    desc: "Find the best flight deals worldwide with our comprehensive booking platform. We offer competitive prices and a wide selection of airlines to suit every budget. Book your flights with ease and enjoy seamless travel experiences. Our 24/7 customer support is always ready to assist with any booking needs.",
    link: "/flights",
  },
  {
    icon: FaHotel,
    title: "Hotels",
    desc: "Book stays from luxury resorts to budget-friendly accommodations with our extensive hotel network. We partner with top-rated hotels worldwide to provide you with the best options. Enjoy exclusive deals and member discounts on your hotel bookings. Our platform offers detailed reviews and photos to help you choose the perfect stay.",
    link: "/hotels",
  },
  {
    icon: FaCar,
    title: "Car Rentals",
    desc: "Rent cars at the best prices from leading rental companies around the globe. Choose from a variety of vehicles including economy, luxury, and SUVs for your travel needs. Our platform ensures transparent pricing with no hidden fees. Enjoy flexible pickup and drop-off locations at airports and city centers.",
    link: "/car-rentals",
  },
  {
    icon: FaArrowRight,
    title: "Transfers",
    desc: "Seamless airport and city transfers to make your journey stress-free from start to finish. Our professional drivers ensure punctual and safe transportation services. Book private transfers, shared shuttles, or luxury vehicles as per your preference. We offer 24/7 availability for all your transfer needs worldwide.",
    link: "/transfers",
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
          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4 animate-fade-in">
            Book Flights, Hotels & More
          </h1>
          <p
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Discover amazing deals on flights, hotels, car rentals and transfers
            worldwide
          </p>

          {/* Search Card */}
          <div
            className="max-w-3xl mx-auto bg-card rounded-2xl p-4 search-shadow animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Tabs */}
            <div className="flex gap-1 mb-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap
                    ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <Input placeholder="From" className="bg-secondary border-0" />
              <Input placeholder="To" className="bg-secondary border-0" />
              <Input
                type="date"
                placeholder="Date"
                className="bg-secondary border-0"
              />
              <Input
                type="number"
                placeholder="Guests"
                min={1}
                className="bg-secondary border-0"
              />
              <Button variant="hero" className="w-full">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
              Popular Destinations
            </h2>
            <p className="text-muted-foreground mt-1">
              Explore trending travel spots
            </p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/destinations">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {destinations.map((d) => (
            <Link
              to="/destinations"
              key={d.name}
              className="group rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow"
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
              <div className="p-3">
                <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  {d.name}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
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
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground text-center mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {services.map((s) => (
              <Link
                to={s.link}
                key={s.title}
                className="bg-card rounded-xl p-8 text-center card-shadow hover:card-hover-shadow transition-shadow group"
              >
                <div className="w-16 h-16 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="text-base text-muted-foreground">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-primary rounded-2xl p-8 md:p-12">
          <Tag className="w-10 h-10 text-accent mx-auto mb-4" />
          <h2 className="font-display font-bold text-2xl md:text-3xl text-primary-foreground mb-3">
            Best Travel Deals
          </h2>
          <p className="text-primary-foreground/70 max-w-md mx-auto mb-6">
            Get exclusive discounts on flights, hotels, and vacation packages
          </p>
          <Button variant="hero" size="lg">
            View Deals
          </Button>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
