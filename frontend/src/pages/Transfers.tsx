import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Clock, Users, Car } from "lucide-react";
import transfersBg from "@/assets/paris.jpg";

const transferOptions = [
  { id: 1, type: "Private Transfer", vehicle: "Sedan", seats: 4, price: 55, time: "On demand" },
  { id: 2, type: "Shared Transfer", vehicle: "Minibus", seats: 12, price: 25, time: "Scheduled" },
  { id: 3, type: "VIP Transfer", vehicle: "Luxury SUV", seats: 4, price: 120, time: "On demand" },
];

const Transfers = () => (
  <PageLayout>
    <section className="relative py-16 lg:py-20 overflow-hidden">
      {/* Background Image */}
      <img
        src={transfersBg}
        alt="Transfers background"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={400}
      />
      <div className="absolute inset-0 bg-primary/80" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-6">
        <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-2 text-center">
          Transfers
        </h1>
        <p className="text-primary-foreground/90 text-base lg:text-lg text-center mb-6 max-w-2xl mx-auto">
          Book reliable transfer services for your journey
        </p>
        <div className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input placeholder="Pickup Location" className="bg-secondary border-0 h-11 lg:h-12" />
            <Input placeholder="Drop-off Location" className="bg-secondary border-0 h-11 lg:h-12" />
            <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
            <Button variant="default" className="w-full h-11 lg:h-12">Search</Button>
          </div>
        </div>
      </div>
    </section>

    <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12 space-y-4 lg:space-y-5">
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
            <p className="text-xl font-bold text-primary">${t.price}</p>
            <Button>Book Now</Button>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Transfers;
