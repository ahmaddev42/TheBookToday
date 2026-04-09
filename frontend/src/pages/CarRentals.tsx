import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Car, Fuel, Users } from "lucide-react";

// Unsplash CDN URL for car rentals banner
const carRentalsBg = "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920&h=400&fit=crop&q=90";

const mockCars = [
  { 
    id: 1, 
    model: "Toyota Camry", 
    type: "Sedan", 
    fuel: "Petrol", 
    seats: 5, 
    price: 45, 
    transmission: "Automatic",
    img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=500&fit=crop&q=90",
    description: "Reliable sedan perfect for city driving. Spacious interior, excellent fuel economy, and advanced safety features."
  },
  { 
    id: 2, 
    model: "BMW X5", 
    type: "SUV", 
    fuel: "Diesel", 
    seats: 7, 
    price: 95, 
    transmission: "Automatic",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=90",
    description: "Luxury SUV with premium features. Spacious 7-seater with leather interior, panoramic sunroof, and all-wheel drive."
  },
  { 
    id: 3, 
    model: "Honda Civic", 
    type: "Sedan", 
    fuel: "Hybrid", 
    seats: 5, 
    price: 38, 
    transmission: "Automatic",
    img: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=500&fit=crop&q=90",
    description: "Eco-friendly hybrid sedan combining efficiency with style. Outstanding fuel economy and modern technology features."
  },
  { 
    id: 4, 
    model: "Mercedes Sprinter", 
    type: "Van", 
    fuel: "Diesel", 
    seats: 12, 
    price: 120, 
    transmission: "Manual",
    img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=500&fit=crop&q=90",
    description: "Spacious passenger van ideal for group travel. Accommodates 12 passengers with ample luggage space and air conditioning."
  },
  { 
    id: 5, 
    model: "Tesla Model 3", 
    type: "Sedan", 
    fuel: "Electric", 
    seats: 5, 
    price: 65, 
    transmission: "Automatic",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=500&fit=crop&q=90",
    description: "Cutting-edge electric sedan with zero emissions. Features autopilot capability, premium interior, and instant acceleration."
  },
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

          <div className="lg:col-span-3 xl:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {mockCars.filter((c) => c.price <= priceMax).map((c) => (
              <div key={c.id} className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2">
                {/* Car Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={c.img} 
                    alt={c.model}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/30 to-transparent" />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                    <p className="text-xl font-bold text-primary">${c.price}<span className="text-sm font-normal">/day</span></p>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute bottom-4 left-4 bg-blue-500 rounded-full px-4 py-1.5 shadow-lg">
                    <p className="text-sm font-semibold text-white">{c.type}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Car className="w-6 h-6 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {c.model}
                      </h3>
                      <p className="text-sm text-muted-foreground">{c.transmission}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex items-center justify-between mb-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-medium">{c.seats} Seats</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Fuel className="w-5 h-5 text-blue-500" />
                      <span className="text-sm font-medium">{c.fuel}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-3 font-medium">
                    {c.description}
                  </p>

                  {/* Book Button */}
                  <Button className="w-full group-hover:shadow-lg transition-shadow duration-300">
                    Rent Now
                  </Button>
                </div>

                {/* Decorative Bottom Bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default CarRentals;
