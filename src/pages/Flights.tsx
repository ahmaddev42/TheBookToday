import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plane, Clock, ArrowRight } from "lucide-react";

const airlines = ["Emirates", "Qatar Airways", "Delta", "United", "Air Canada"];
const mockFlights = [
  { id: 1, airline: "Emirates", from: "Dubai", to: "London", depart: "08:00", arrive: "14:30", duration: "7h 30m", stops: "Non-stop", price: 450 },
  { id: 2, airline: "Qatar Airways", from: "Doha", to: "Paris", depart: "10:15", arrive: "16:45", duration: "6h 30m", stops: "Non-stop", price: 380 },
  { id: 3, airline: "Delta", from: "New York", to: "Toronto", depart: "12:00", arrive: "14:30", duration: "2h 30m", stops: "Non-stop", price: 210 },
  { id: 4, airline: "United", from: "Los Angeles", to: "Dubai", depart: "22:00", arrive: "20:30", duration: "16h 30m", stops: "1 Stop", price: 680 },
  { id: 5, airline: "Air Canada", from: "Toronto", to: "London", depart: "19:00", arrive: "07:30", duration: "7h 30m", stops: "Non-stop", price: 520 },
];

const Flights = () => {
  const [priceMax, setPriceMax] = useState(1000);

  return (
    <PageLayout>
      {/* Search */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display font-bold text-2xl text-primary-foreground mb-4">Search Flights</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <Input placeholder="From" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input placeholder="To" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
            <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
            <Button variant="hero">Search</Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <aside className="bg-card rounded-xl p-5 card-shadow h-fit">
            <h3 className="font-display font-semibold text-foreground mb-4">Filters</h3>
            <div className="mb-5">
              <label className="text-sm font-medium text-foreground mb-2 block">Max Price: ${priceMax}</label>
              <input type="range" min={100} max={1500} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-accent" />
            </div>
            <div className="mb-5">
              <label className="text-sm font-medium text-foreground mb-2 block">Stops</label>
              <div className="space-y-2">
                {["Non-stop", "1 Stop", "2+ Stops"].map((s) => (
                  <label key={s} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Checkbox /> {s}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Airlines</label>
              <div className="space-y-2">
                {airlines.map((a) => (
                  <label key={a} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Checkbox /> {a}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3 space-y-4">
            {mockFlights.filter((f) => f.price <= priceMax).map((f) => (
              <div key={f.id} className="bg-card rounded-xl p-5 card-shadow hover:card-hover-shadow transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Plane className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{f.airline}</p>
                    <p className="text-sm text-muted-foreground">{f.from} → {f.to}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="font-semibold text-foreground">{f.depart}</p>
                    <p className="text-muted-foreground text-xs">{f.from}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{f.duration}</p>
                    <div className="w-16 h-px bg-border" />
                    <p className="text-xs text-muted-foreground">{f.stops}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">{f.arrive}</p>
                    <p className="text-muted-foreground text-xs">{f.to}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-xl font-bold text-accent">${f.price}</p>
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

export default Flights;
