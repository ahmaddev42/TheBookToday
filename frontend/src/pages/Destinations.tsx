import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPin, BookOpen, ArrowRight } from "lucide-react";
import dubaiImg from "@/assets/dubai.jpg";
import parisImg from "@/assets/paris.jpg";
import romeImg from "@/assets/rome.jpg";
import londonImg from "@/assets/london.jpg";
import newyorkImg from "@/assets/newyork.jpg";
import torontoImg from "@/assets/toronto.jpg";
import heroBgImg from "@/assets/hero-bg.jpg";

const destinations = [
  {
    name: "Dubai",
    country: "UAE",
    desc: "Luxury shopping, ultramodern architecture, and vibrant nightlife",
    img: dubaiImg,
  },
  {
    name: "Paris",
    country: "France",
    desc: "The city of lights, romance, and world-class cuisine",
    img: parisImg,
  },
  {
    name: "Rome",
    country: "Italy",
    desc: "Ancient ruins, incredible art, and authentic Italian food",
    img: romeImg,
  },
  {
    name: "London",
    country: "UK",
    desc: "Rich history, iconic landmarks, and diverse culture",
    img: londonImg,
  },
];

const tips = [
  {
    title: "Best Time to Visit Europe",
    excerpt:
      "Spring and early fall offer the best weather and fewer crowds for European travel. During these seasons, you can enjoy mild temperatures perfect for sightseeing and outdoor activities. Avoid the peak summer months when prices are higher and tourist spots are overcrowded. Plan your trip accordingly to make the most of your European adventure.",
    img: heroBgImg,
  },
  {
    title: "Budget Travel Tips",
    excerpt:
      "How to explore the world without breaking the bank — booking hacks included. Start by using travel comparison sites to find the best deals on flights and accommodations. Consider off-peak travel to save on costs and enjoy a more relaxed experience. Look for free attractions and local markets to immerse yourself in the culture affordably. With smart planning, you can travel extensively on a budget.",
    img: torontoImg,
  },
  {
    title: "Top Beach Destinations 2026",
    excerpt:
      "From Maldives to Bali, discover the world's most stunning beach getaways. These destinations offer pristine white sands, crystal-clear waters, and luxurious resorts. Whether you're seeking adventure or relaxation, these spots provide unforgettable experiences. Explore coral reefs, indulge in water sports, or simply unwind under the sun. Plan your beach vacation for an ultimate escape.",
    img: newyorkImg,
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((d) => (
          <div
            key={d.name}
            className="bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group"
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
              >
                Explore <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Travel Guides */}
    <section className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-8 flex items-center gap-2 justify-center">
          <BookOpen className="w-7 h-7 text-accent" /> Travel Guides & Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tips.map((t) => (
            <div
              key={t.title}
              className="bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group"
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
