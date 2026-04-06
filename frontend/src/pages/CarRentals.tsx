import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Car, Fuel, Users } from "lucide-react";
import carRentalsBg from "@/assets/newyork.jpg";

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
      <section className="relative py-16 lg:py-20 overflow-hidden">
        {/* Background Image */}
        <img
          src={carRentalsBg}
          alt="Car Rentals background"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={400}
        />
        <div className="absolute inset-0 bg-primary/80" />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-6">
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-2 text-center">
            Car Rentals
          </h1>
          <p className="text-primary-foreground/90 text-base lg:text-lg text-center mb-6 max-w-2xl mx-auto">
            Rent the perfect car for your trip
          </p>
          <div className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Input placeholder="Pickup Location" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
              <Button variant="default" className="w-full h-11 lg:h-12">Search</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
          <aside className="bg-card rounded-xl p-5 lg:p-6 card-shadow h-fit lg:col-span-1">
            <h3 className="font-display font-semibold text-base lg:text-lg text-foreground mb-4">Filters</h3>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Max Price: ${priceMax}/day</label>
              <input type="range" min={20} max={300} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Type</label>
              <div className="space-y-2">
                {["Sedan", "SUV", "Van", "Compact"].map((t) => (
                  <label key={t} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground"><Checkbox /> {t}</label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Fuel Type</label>
              <div className="space-y-2">
                {["Petrol", "Diesel", "Electric", "Hybrid"].map((f) => (
                  <label key={f} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground"><Checkbox /> {f}</label>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 xl:col-span-4 space-y-4 lg:space-y-5">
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
                  <p className="text-xl font-bold text-primary">${c.price}<span className="text-sm font-normal text-muted-foreground">/day</span></p>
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
