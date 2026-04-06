import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, Clock, Users } from "lucide-react";

const transferOptions = [
  { id: 1, type: "Sedan", seats: 3, price: 45, time: "30 min", desc: "Comfortable sedan for up to 3 passengers" },
  { id: 2, type: "SUV", seats: 5, price: 65, time: "30 min", desc: "Spacious SUV for families and groups" },
  { id: 3, type: "Van", seats: 8, price: 85, time: "35 min", desc: "Large van for groups with luggage" },
  { id: 4, type: "Luxury Sedan", seats: 3, price: 95, time: "30 min", desc: "Premium experience with luxury vehicle" },
];

const AirportTransfers = () => (
  <PageLayout>
    <section className="bg-primary py-8">
      <div className="container mx-auto px-4">
        <h1 className="font-display font-bold text-2xl text-primary-foreground mb-4">Airport Transfers</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Input placeholder="Airport" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
          <Input placeholder="Destination" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
          <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
          <Button variant="hero">Search</Button>
        </div>
      </div>
    </section>

    <div className="container mx-auto px-4 py-8">
      <h2 className="font-display font-bold text-xl text-foreground mb-6">Available Transfer Options</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {transferOptions.map((t) => (
          <div key={t.id} className="bg-card rounded-xl p-6 card-shadow hover:card-hover-shadow transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{t.type}</h3>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Users className="w-4 h-4" />{t.seats} passengers</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />~{t.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-xl font-bold text-accent">${t.price}</p>
                <Button size="sm">Book Now</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </PageLayout>
);

export default AirportTransfers;
