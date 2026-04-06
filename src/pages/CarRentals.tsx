import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Car, Fuel, Users } from "lucide-react";

const mockCars = [
  { id: 1, model: "Toyota Camry", type: "Sedan", fuel: "Petrol", seats: 5, price: 45, transmission: "Automatic" },
  { id: 2, model: "BMW X5", type: "SUV", fuel: "Diesel", seats: 7, price: 95, transmission: "Automatic" },
  { id: 3, model: "Honda Civic", type: "Sedan", fuel: "Hybrid", seats: 5, price: 38, transmission: "Automatic" },
  { id: 4, model: "Mercedes Sprinter", type: "Van", fuel: "Diesel", seats: 12, price: 120, transmission: "Manual" },
  { id: 5, model: "Tesla Model 3", type: "Sedan", fuel: "Electric", seats: 5, price: 65, transmission: "Automatic" },
];

const CarRentals = () => {
  const [priceMax, setPriceMax] = useState(200);

  return (
    <PageLayout>
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-bold text-2xl text-primary-foreground mb-4">Car Rentals</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input placeholder="Pickup Location" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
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
              <label className="text-sm font-medium text-foreground mb-2 block">Max Price: ${priceMax}/day</label>
              <input type="range" min={20} max={300} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-accent" />
            </div>
            <div className="mb-5">
              <label className="text-sm font-medium text-foreground mb-2 block">Type</label>
              <div className="space-y-2">
                {["Sedan", "SUV", "Van", "Compact"].map((t) => (
                  <label key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><Checkbox /> {t}</label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Fuel Type</label>
              <div className="space-y-2">
                {["Petrol", "Diesel", "Electric", "Hybrid"].map((f) => (
                  <label key={f} className="flex items-center gap-2 text-sm text-muted-foreground"><Checkbox /> {f}</label>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-4">
            {mockCars.filter((c) => c.price <= priceMax).map((c) => (
              <div key={c.id} className="bg-card rounded-xl p-5 card-shadow hover:card-hover-shadow transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Car className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{c.model}</p>
                    <p className="text-sm text-muted-foreground">{c.type} · {c.transmission}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="w-4 h-4" />{c.seats} seats</span>
                  <span className="flex items-center gap-1"><Fuel className="w-4 h-4" />{c.fuel}</span>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-xl font-bold text-accent">${c.price}<span className="text-sm font-normal text-muted-foreground">/day</span></p>
                  <Button>Book Now</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default CarRentals;
