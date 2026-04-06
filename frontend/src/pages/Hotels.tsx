import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Star, MapPin } from "lucide-react";
import dubaiImg from "@/assets/dubai.jpg";
import parisImg from "@/assets/paris.jpg";
import londonImg from "@/assets/london.jpg";
import romeImg from "@/assets/rome.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const mockHotels = [
  { id: 1, name: "Burj Al Arab Suites", location: "Dubai, UAE", price: 320, rating: 4.9, img: dubaiImg, amenities: ["Pool", "Spa", "WiFi"] },
  { id: 2, name: "Le Grand Paris Hotel", location: "Paris, France", price: 245, rating: 4.7, img: parisImg, amenities: ["WiFi", "Breakfast", "Gym"] },
  { id: 3, name: "The London Mayfair", location: "London, UK", price: 280, rating: 4.8, img: londonImg, amenities: ["Pool", "WiFi", "Restaurant"] },
  { id: 4, name: "Roma Luxury Suite", location: "Rome, Italy", price: 195, rating: 4.6, img: romeImg, amenities: ["WiFi", "Breakfast", "Bar"] },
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
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3"><MapPin className="w-3.5 h-3.5" />{h.location}</p>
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
