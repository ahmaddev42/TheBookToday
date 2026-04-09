import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPin, BookOpen, ArrowRight } from "lucide-react";

// Unsplash CDN URLs for destinations
const heroBgImg = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop&q=90";
const dubaiImg = "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=640&h=512&fit=crop&q=90";
const parisImg = "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=640&h=512&fit=crop&q=90";
const romeImg = "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=640&h=512&fit=crop&q=90";
const londonImg = "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=640&h=512&fit=crop&q=90";
const newyorkImg = "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=640&h=360&fit=crop&q=90";
const torontoImg = "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=640&h=360&fit=crop&q=90";

const destinations = [
  {
    name: "Dubai",
    country: "UAE",
    desc: "Experience luxury shopping, ultramodern architecture, and vibrant nightlife. Visit the iconic Burj Khalifa, explore traditional souks, and enjoy world-class dining in this futuristic desert oasis.",
    img: dubaiImg,
  },
  {
    name: "Paris",
    country: "France",
    desc: "The city of lights, romance, and world-class cuisine. Discover the Eiffel Tower, Louvre Museum, charming cafes, and stroll along the Seine River in this timeless European capital.",
    img: parisImg,
  },
  {
    name: "Rome",
    country: "Italy",
    desc: "Ancient ruins, incredible art, and authentic Italian food. Explore the Colosseum, Vatican City, Trevi Fountain, and indulge in pasta and gelato in the Eternal City.",
    img: romeImg,
  },
  {
    name: "London",
    country: "UK",
    desc: "Rich history, iconic landmarks, and diverse culture. Visit Buckingham Palace, Tower Bridge, British Museum, and experience the vibrant theater scene in this cosmopolitan city.",
    img: londonImg,
  },
];

const tips = [
  {
    title: "Best Time to Visit Europe",
    excerpt:
      "Spring and early fall offer the best weather and fewer crowds for European travel. During these seasons, you can enjoy mild temperatures perfect for sightseeing and outdoor activities. Avoid the peak summer months when prices are higher and tourist spots are overcrowded. Plan your trip accordingly to make the most of your European adventure.",
    img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=640&h=360&fit=crop&q=90",
  },
  {
    title: "Budget Travel Tips",
    excerpt:
      "How to explore the world without breaking the bank — booking hacks included. Start by using travel comparison sites to find the best deals on flights and accommodations. Consider off-peak travel to save on costs and enjoy a more relaxed experience. Look for free attractions and local markets to immerse yourself in the culture affordably. With smart planning, you can travel extensively on a budget.",
    img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=640&h=360&fit=crop&q=90",
  },
  {
    title: "Top Beach Destinations 2026",
    excerpt:
      "From Maldives to Bali, discover the world's most stunning beach getaways. These destinations offer pristine white sands, crystal-clear waters, and luxurious resorts. Whether you're seeking adventure or relaxation, these spots provide unforgettable experiences. Explore coral reefs, indulge in water sports, or simply unwind under the sun. Plan your beach vacation for an ultimate escape.",
    img: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=640&h=360&fit=crop&q=90",
  },
];

const Destinations = () => (
  <PageLayout>
    {/* Banner */}
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
      <img
        src={dubaiImg}
        alt="Destinations banner"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-primary/60" />
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-3">
          Explore Top Destinations
        </h1>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto">
          Discover the world's most exciting travel destinations and plan your
          next adventure
        </p>
      </div>
    </section>

    {/* Destination Cards */}
    <section className="container mx-auto px-4 py-12">
      <div className="text-center mb-8 animate-fade-in-down">
        <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground mb-3">
          Featured Destinations
        </h2>
        <p className="text-muted-foreground max-w-3xl mx-auto" style={{ fontFamily: 'BlinkMacSystemFont, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', fontSize: '16px', fontWeight: 400, lineHeight: '24px' }}>
          From bustling cities to serene beaches, explore our handpicked destinations offering unique experiences, rich culture, and unforgettable memories. Whether you seek adventure, relaxation, or cultural immersion, find your ideal travel destination here.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {destinations.map((d, index) => (
          <div
            key={d.name}
            className={`bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group ${
              index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
            } delay-${(index + 1) * 100}`}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                loading="lazy"
                width={640}
                height={512}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-4">
              <h3 className="font-display font-semibold text-foreground flex items-center gap-1 group-hover:underline">
                <MapPin className="w-4 h-4 text-accent" />
                {d.name}, {d.country}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 mb-3">
                {d.desc}
              </p>
              <Button
                size="sm"
                variant="outline"
                className="w-full group-hover:underline"
                asChild
              >
                <Link to="/#popular-destinations">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Travel Guides */}
    <section className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-8 flex items-center gap-2 justify-center animate-fade-in-down">
          <BookOpen className="w-7 h-7 text-accent" /> Travel Guides & Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tips.map((t, index) => (
            <div
              key={t.title}
              className={`bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group animate-fade-in-up delay-${(index + 1) * 100}`}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.title}
                  loading="lazy"
                  width={640}
                  height={360}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg text-foreground mb-3 hover:underline">
                  {t.title}
                </h3>
                <p className="text-base text-muted-foreground mb-4">
                  {t.excerpt}
                </p>
                <Button
                  variant="link"
                  className="p-0 h-auto text-primary hover:text-primary/80 hover:underline"
                >
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Destinations;
