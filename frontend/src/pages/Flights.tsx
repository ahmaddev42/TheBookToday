import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plane, Clock, ArrowRight } from "lucide-react";

// Unsplash CDN URL for flights banner
const flightsBg = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=400&fit=crop&q=80";

const airlines = ["Emirates", "Qatar Airways", "Delta", "United", "Air Canada"];
const mockFlights = [
  { 
    id: 1, 
    airline: "Emirates", 
    from: "Dubai", 
    to: "London", 
    depart: "08:00", 
    arrive: "14:30", 
    duration: "7h 30m", 
    stops: "Non-stop", 
    price: 450,
    img: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=400&fit=crop&crop=center&q=90",
    description: "Emirates is the flag carrier of the United Arab Emirates, based in Dubai. Known for luxury service and modern fleet, connecting passengers worldwide.",
  },
  { 
    id: 2, 
    airline: "Qatar Airways", 
    from: "Doha", 
    to: "Paris", 
    depart: "10:15", 
    arrive: "16:45", 
    duration: "6h 30m", 
    stops: "Non-stop", 
    price: 380,
    img: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&h=400&fit=crop&crop=center&q=90",
    description: "Qatar Airways is the state-owned flag carrier of Qatar, based in Doha. Award-winning airline offering premium service and extensive global network.",
  },
  { 
    id: 3, 
    airline: "Delta", 
    from: "New York", 
    to: "Toronto", 
    depart: "12:00", 
    arrive: "14:30", 
    duration: "2h 30m", 
    stops: "Non-stop", 
    price: 210,
    img: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&h=400&fit=crop&crop=center&q=90",
    description: "Delta Air Lines is a major American airline headquartered in Atlanta, Georgia. One of the world's largest airlines serving domestic and international routes.",
  },
  { 
    id: 4, 
    airline: "United", 
    from: "Los Angeles", 
    to: "Dubai", 
    depart: "22:00", 
    arrive: "20:30", 
    duration: "16h 30m", 
    stops: "1 Stop", 
    price: 680,
    img: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&h=400&fit=crop&crop=center&q=90",
    description: "United Airlines is a major American airline based in Chicago, Illinois. Extensive network across Americas, Europe, Asia, and the Middle East.",
  },
  { 
    id: 5, 
    airline: "Air Canada", 
    from: "Toronto", 
    to: "London", 
    depart: "19:00", 
    arrive: "07:30", 
    duration: "7h 30m", 
    stops: "Non-stop", 
    price: 520,
    img: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=800&h=400&fit=crop&crop=center&q=90",
    description: "Air Canada is the flag carrier and largest airline of Canada, based in Montreal. Serving over 200 destinations worldwide with excellent service.",
  },
];

const Flights = () => {
  const [priceMax, setPriceMax] = useState(1000);

  return (
    <PageLayout>
      {/* Search */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        {/* Background Image */}
        <img
          src={flightsBg}
          alt="Flights background"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={400}
        />
        <div className="absolute inset-0 bg-primary/80" />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-6">
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-2 text-center">
            Search Flights
          </h1>
          <p className="text-primary-foreground/90 text-base lg:text-lg text-center mb-6 max-w-2xl mx-auto">
            Find the best flight deals for your journey
          </p>
          <div className="max-w-5xl mx-auto bg-card rounded-2xl p-4 lg:p-6 search-shadow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <Input placeholder="From" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input placeholder="To" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
              <Input type="date" className="bg-secondary border-0 h-11 lg:h-12" />
              <Button variant="default" className="w-full h-11 lg:h-12">Search</Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
          {/* Filters */}
          <aside className="bg-card rounded-xl p-5 lg:p-6 card-shadow h-fit lg:col-span-1">
            <h3 className="font-display font-semibold text-base lg:text-lg text-foreground mb-4">Filters</h3>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Max Price: ${priceMax}</label>
              <input type="range" min={100} max={1500} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div className="mb-5">
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Stops</label>
              <div className="space-y-2">
                {["Non-stop", "1 Stop", "2+ Stops"].map((s) => (
                  <label key={s} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground">
                    <Checkbox /> {s}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm lg:text-base font-medium text-foreground mb-2 block">Airlines</label>
              <div className="space-y-2">
                {airlines.map((a) => (
                  <label key={a} className="flex items-center gap-2 text-sm lg:text-base text-muted-foreground">
                    <Checkbox /> {a}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="lg:col-span-3 xl:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {mockFlights.filter((f) => f.price <= priceMax).map((f) => (
              <div key={f.id} className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2">
                {/* Flight Image */}
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={f.img} 
                    alt={f.airline}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/30 to-transparent" />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                    <p className="text-xl font-bold text-primary">${f.price}</p>
                  </div>

                  {/* Airline Badge */}
                  <div className="absolute bottom-4 left-4 bg-blue-500 rounded-full px-4 py-1.5 shadow-lg">
                    <p className="text-sm font-semibold text-white">{f.airline}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Route */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-center flex-1">
                      <p className="text-2xl font-bold text-foreground">{f.depart}</p>
                      <p className="text-sm text-muted-foreground">{f.from}</p>
                    </div>
                    <div className="flex flex-col items-center px-4">
                      <Plane className="w-5 h-5 text-blue-500 mb-1" />
                      <div className="w-16 h-px bg-blue-500" />
                      <p className="text-xs text-muted-foreground mt-1">{f.duration}</p>
                    </div>
                    <div className="text-center flex-1">
                      <p className="text-2xl font-bold text-foreground">{f.arrive}</p>
                      <p className="text-sm text-muted-foreground">{f.to}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">{f.stops}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-muted-foreground">Direct</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-2 font-medium">
                    {f.description}
                  </p>

                  {/* Book Button */}
                  <Button className="w-full group-hover:shadow-lg transition-shadow duration-300">
                    Book Flight <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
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

export default Flights;
