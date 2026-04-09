import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, Clock, Users } from "lucide-react";

// Unsplash CDN URL for airport transfers banner - airport building/terminal specific
const airportTransfersBg = "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1920&h=400&fit=crop&q=90";

const transferOptions = [
  { 
    id: 1, 
    type: "Sedan", 
    seats: 3, 
    price: 45, 
    time: "30 min", 
    desc: "Comfortable sedan perfect for business travelers and couples. Professional service with meet-and-greet at arrivals.",
    img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
  { 
    id: 2, 
    type: "SUV", 
    seats: 5, 
    price: 65, 
    time: "30 min", 
    desc: "Spacious SUV ideal for families with luggage. Extra room for comfort and all your belongings.",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
  { 
    id: 3, 
    type: "Van", 
    seats: 8, 
    price: 85, 
    time: "35 min", 
    desc: "Large van perfect for group travel with ample luggage space. Ideal for corporate teams and large families.",
    img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
  { 
    id: 4, 
    type: "Luxury Sedan", 
    seats: 3, 
    price: 95, 
    time: "30 min", 
    desc: "Premium luxury experience with high-end vehicles. Executive service with professional chauffeurs.",
    img: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=500&fit=crop&q=90",
    gradient: "from-blue-500 to-blue-600",
  },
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
      <div className="text-center mb-10">
        <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground mb-3">
          Choose Your Perfect Ride
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
          Select from our premium fleet of vehicles for a comfortable and reliable airport transfer experience
        </p>
        <p className="text-muted-foreground max-w-3xl mx-auto" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: '24px' }}>
          Our airport transfer service offers hassle-free transportation to and from the airport with professional drivers, flight tracking, meet-and-greet service, and flexible booking options. Whether you're traveling for business or leisure, we ensure a smooth and stress-free journey with on-time pickups and comfortable rides.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {transferOptions.map((t, index) => (
          <div 
            key={t.id} 
            className="group relative bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Car Image */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={t.img} 
                alt={t.type}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${t.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
              
              {/* Price Badge */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <p className="text-2xl font-bold text-primary">${t.price}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500`}>
                    <Car className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                      {t.type}
                    </h3>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="flex items-center gap-6 mb-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{t.seats} Passengers</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">~{t.time}</span>
                </div>
              </div>

              {/* Book Button */}
              <Button className="w-full group-hover:shadow-lg transition-shadow duration-300">
                Book Now
              </Button>
            </div>

            {/* Decorative Element */}
            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${t.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
          </div>
        ))}
      </div>
    </div>
  </PageLayout>
);

export default AirportTransfers;
