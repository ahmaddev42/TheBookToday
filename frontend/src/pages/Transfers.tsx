import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Clock, Users, Car } from "lucide-react";

// Unsplash CDN URL for transfers banner - transfer/transportation service specific
const transfersBg = "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1920&h=400&fit=crop&q=90";

const transferOptions = [
  { 
    id: 1, 
    type: "Private Transfer", 
    vehicle: "Sedan", 
    seats: 4, 
    price: 55, 
    time: "On demand",
    desc: "Exclusive private ride with professional driver. Enjoy comfort and privacy with door-to-door service.",
    img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
  { 
    id: 2, 
    type: "Shared Transfer", 
    vehicle: "Minibus", 
    seats: 12, 
    price: 25, 
    time: "Scheduled",
    desc: "Affordable shared rides with other travelers. Cost-effective option with fixed schedules and multiple stops.",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
  { 
    id: 3, 
    type: "VIP Transfer", 
    vehicle: "Luxury SUV", 
    seats: 4, 
    price: 120, 
    time: "On demand",
    desc: "Premium luxury experience with top-tier service. High-end vehicles, professional chauffeurs, and VIP treatment.",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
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

    <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <div className="text-center mb-10 animate-fade-in-down">
        <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground mb-3">
          Select Your Transfer Service
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
          Comfortable and reliable transfer options for every journey
        </p>
        <p className="text-muted-foreground max-w-3xl mx-auto" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: '24px' }}>
          Whether you need a private ride for business, a shared shuttle for budget travel, or VIP luxury service for special occasions, we offer professional transfer solutions with experienced drivers, modern vehicles, and 24/7 customer support. Book your transfer now and travel with confidence.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto">
        {transferOptions.map((t, index) => (
          <div 
            key={t.id} 
            className={`group bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-1 ${
              index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
            } delay-${(index + 1) * 100}`}
          >
            <div className="flex flex-col md:flex-row">
              {/* Image Section */}
              <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden">
                <img 
                  src={t.img} 
                  alt={t.type}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent" />
                
                {/* Type Badge */}
                <div className="absolute top-4 left-4 bg-blue-500 rounded-full px-4 py-2 shadow-lg">
                  <p className="text-sm font-bold text-white">{t.type}</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="md:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500">
                      <Car className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-xl text-foreground mb-1 group-hover:text-primary transition-colors">
                        {t.vehicle}
                      </h3>
                      <p className="text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>

                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-5 pt-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Capacity</p>
                        <p className="text-sm font-semibold text-foreground">{t.seats} Passengers</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Availability</p>
                        <p className="text-sm font-semibold text-foreground">{t.time}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-3xl font-bold text-primary">${t.price}</p>
                  </div>
                  <Button size="lg" className="group-hover:shadow-lg transition-shadow duration-300">
                    Book Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Decorative Side Bar */}
            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-blue-600 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  </PageLayout>
);

export default Transfers;
