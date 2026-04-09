import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Star, MapPin } from "lucide-react";

// Unsplash CDN URLs for real hotel images
const heroBg = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=400&fit=crop&q=90";
const dubaiImg = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop&q=90";
const parisImg = "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&h=500&fit=crop&q=90";
const londonImg = "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=90";
const romeImg = "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=90";

const mockHotels = [
  { 
    id: 1, 
    name: "Burj Al Arab Suites", 
    location: "Dubai, UAE", 
    price: 320, 
    rating: 4.9, 
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=90", 
    amenities: ["Pool", "Spa", "WiFi"],
    description: "Experience ultimate luxury at Dubai's iconic 7-star hotel with stunning Arabian Gulf views. Features opulent suites with gold-plated fixtures, world-class spa facilities, infinity pools, and Michelin-starred dining. Personalized butler service ensures an unforgettable stay in the heart of Dubai's luxury district."
  },
  { 
    id: 2, 
    name: "Le Grand Paris Hotel", 
    location: "Paris, France", 
    price: 245, 
    rating: 4.7, 
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=90", 
    amenities: ["WiFi", "Breakfast", "Gym"],
    description: "Elegant Parisian hotel located steps from the Eiffel Tower, featuring classic French architecture and refined interiors. Enjoy gourmet French cuisine at our restaurant, relax in beautifully appointed rooms with city views, and experience authentic Parisian hospitality. Perfect location for exploring the City of Light."
  },
  { 
    id: 3, 
    name: "The London Mayfair", 
    location: "London, UK", 
    price: 280, 
    rating: 4.8, 
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=90", 
    amenities: ["Pool", "WiFi", "Restaurant"],
    description: "Sophisticated luxury hotel in London's prestigious Mayfair district, blending British elegance with modern amenities. Features spacious rooms with contemporary design, rooftop pool with panoramic city views, award-winning restaurant, and exclusive spa. Walking distance to Hyde Park, Buckingham Palace, and Oxford Street shopping."
  },
  { 
    id: 4, 
    name: "Roma Luxury Suite", 
    location: "Rome, Italy", 
    price: 195, 
    rating: 4.6, 
    img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop&q=90", 
    amenities: ["WiFi", "Breakfast", "Bar"],
    description: "Historic Italian boutique hotel where ancient charm meets modern comfort in the Eternal City. Located within walking distance of the Colosseum and Roman Forum, featuring elegant suites with marble bathrooms, rooftop terrace with stunning city views, authentic Italian breakfast, and cozy wine bar. Experience la dolce vita in style."
  },
];

const Hotels = () => {
  const [priceMax, setPriceMax] = useState(500);

  return (
    <PageLayout>
      <section className="relative py-16 lg:py-20 overflow-hidden">
        {/* Background Image */}
        <img
          src={heroBg}
          alt="Hotels background"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={400}
        />
        <div className="absolute inset-0 bg-primary/80" />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-6">
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-2 text-center">
            Hotels & Stays
          </h1>
          <p className="text-primary-foreground/90 text-base lg:text-lg text-center mb-6 max-w-2xl mx-auto">
            Find the perfect accommodation for your next trip
          </p>
          <div className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Input placeholder="Destination" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" placeholder="Check-in" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" placeholder="Check-out" className="bg-secondary border-0 h-11 lg:h-12" />
              <Button variant="default" className="w-full h-11 lg:h-12">Search Hotels</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
          <aside className="bg-card rounded-xl p-5 lg:p-6 card-shadow h-fit lg:col-span-1">
            <h3 className="font-display font-semibold text-base lg:text-lg text-foreground mb-4">Filters</h3>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Max Price: ${priceMax}/night</label>
              <input type="range" min={50} max={1000} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Rating</label>
              <div className="space-y-2">
                {["5 Stars", "4+ Stars", "3+ Stars"].map((r) => (
                  <label key={r} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground"><Checkbox /> {r}</label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Amenities</label>
              <div className="space-y-2">
                {["WiFi", "Pool", "Spa", "Gym", "Breakfast"].map((a) => (
                  <label key={a} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground"><Checkbox /> {a}</label>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 xl:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
            {mockHotels.filter((h) => h.price <= priceMax).map((h) => (
              <div key={h.id} className="bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={h.img} alt={h.name} loading="lazy" width={640} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display font-semibold text-foreground">{h.name}</h3>
                    <div className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 text-primary fill-primary" />{h.rating}</div>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2"><MapPin className="w-3.5 h-3.5" />{h.location}</p>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2 font-medium">{h.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {h.amenities.map((a) => (
                      <span key={a} className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md">{a}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-primary">${h.price}<span className="text-sm font-normal text-muted-foreground">/night</span></p>
                    <Button size="sm">View Details</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Hotels;
