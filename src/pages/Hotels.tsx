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
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-bold text-2xl text-primary-foreground mb-4">Hotels & Stays</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input placeholder="Destination" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
            <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
            <Button variant="hero">Search</Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="bg-card rounded-xl p-5 card-shadow h-fit">
            <h3 className="font-display font-semibold text-foreground mb-4">Filters</h3>
            <div className="mb-5">
              <label className="text-sm font-medium text-foreground mb-2 block">Max Price: ${priceMax}/night</label>
              <input type="range" min={50} max={1000} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-accent" />
            </div>
            <div className="mb-5">
              <label className="text-sm font-medium text-foreground mb-2 block">Rating</label>
              <div className="space-y-2">
                {["5 Stars", "4+ Stars", "3+ Stars"].map((r) => (
                  <label key={r} className="flex items-center gap-2 text-sm text-muted-foreground"><Checkbox /> {r}</label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Amenities</label>
              <div className="space-y-2">
                {["WiFi", "Pool", "Spa", "Gym", "Breakfast"].map((a) => (
                  <label key={a} className="flex items-center gap-2 text-sm text-muted-foreground"><Checkbox /> {a}</label>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-5">
            {mockHotels.filter((h) => h.price <= priceMax).map((h) => (
              <div key={h.id} className="bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={h.img} alt={h.name} loading="lazy" width={640} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display font-semibold text-foreground">{h.name}</h3>
                    <div className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 text-accent fill-accent" />{h.rating}</div>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3"><MapPin className="w-3.5 h-3.5" />{h.location}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {h.amenities.map((a) => (
                      <span key={a} className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md">{a}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-accent">${h.price}<span className="text-sm font-normal text-muted-foreground">/night</span></p>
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
