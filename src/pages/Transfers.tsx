import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Clock, Users, Car } from "lucide-react";

const transferOptions = [
  { id: 1, type: "Private Transfer", vehicle: "Sedan", seats: 4, price: 55, time: "On demand" },
  { id: 2, type: "Shared Transfer", vehicle: "Minibus", seats: 12, price: 25, time: "Scheduled" },
  { id: 3, type: "VIP Transfer", vehicle: "Luxury SUV", seats: 4, price: 120, time: "On demand" },
];

const Transfers = () => (
  <PageLayout>
    <section className="bg-primary py-8">
      <div className="container mx-auto px-4">
        <h1 className="font-display font-bold text-2xl text-primary-foreground mb-4">Transfers</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Input placeholder="Pickup Location" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
          <Input placeholder="Drop-off Location" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
          <Input type="date" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground" />
          <Button variant="hero">Search</Button>
        </div>
      </div>
    </section>

    <div className="container mx-auto px-4 py-8 space-y-4">
      {transferOptions.map((t) => (
        <div key={t.id} className="bg-card rounded-xl p-6 card-shadow hover:card-hover-shadow transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Car className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">{t.type}</h3>
              <p className="text-sm text-muted-foreground">{t.vehicle}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="w-4 h-4" />{t.seats} seats</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{t.time}</span>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xl font-bold text-accent">${t.price}</p>
            <Button>Book Now</Button>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Transfers;
