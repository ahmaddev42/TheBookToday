import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, Clock, Users } from "lucide-react";
import airportTransfersBg from "@/assets/toronto.jpg";

const transferOptions = [
  { id: 1, type: "Sedan", seats: 3, price: 45, time: "30 min", desc: "Comfortable sedan for up to 3 passengers" },
  { id: 2, type: "SUV", seats: 5, price: 65, time: "30 min", desc: "Spacious SUV for families and groups" },
  { id: 3, type: "Van", seats: 8, price: 85, time: "35 min", desc: "Large van for groups with luggage" },
  { id: 4, type: "Luxury Sedan", seats: 3, price: 95, time: "30 min", desc: "Premium experience with luxury vehicle" },
];

const AirportTransfers = () => (
  <PageLayout>
    <section className="relative py-16 lg:py-20 overflow-hidden">
      {/* Background Image */}
      <img
        src={airportTransfersBg}
        alt="Airport Transfers background"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={400}
      />
      <div className="absolute inset-0 bg-primary/80" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-6">
        <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-2 text-center">
          Airport Transfers
        </h1>
        <p className="text-primary-foreground/90 text-base lg:text-lg text-center mb-6 max-w-2xl mx-auto">
          Comfortable and reliable airport transfer services
        </p>
        <div className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Input placeholder="Airport" className="bg-secondary border-0 h-11 lg:h-12" />
            <Input placeholder="Destination" className="bg-secondary border-0 h-11 lg:h-12" />
            <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
            <Button variant="default" className="w-full h-11 lg:h-12">Search</Button>
          </div>
        </div>
      </div>
    </section>

    <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <h2 className="font-display font-bold text-xl lg:text-2xl text-foreground mb-6">Available Transfer Options</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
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
                <p className="text-xl font-bold text-primary">${t.price}</p>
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
