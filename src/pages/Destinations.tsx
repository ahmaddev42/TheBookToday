import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPin, BookOpen, ArrowRight } from "lucide-react";
import dubaiImg from "@/assets/dubai.jpg";
import parisImg from "@/assets/paris.jpg";
import romeImg from "@/assets/rome.jpg";
import londonImg from "@/assets/london.jpg";

const destinations = [
  { name: "Dubai", country: "UAE", desc: "Luxury shopping, ultramodern architecture, and vibrant nightlife", img: dubaiImg },
  { name: "Paris", country: "France", desc: "The city of lights, romance, and world-class cuisine", img: parisImg },
  { name: "Rome", country: "Italy", desc: "Ancient ruins, incredible art, and authentic Italian food", img: romeImg },
  { name: "London", country: "UK", desc: "Rich history, iconic landmarks, and diverse culture", img: londonImg },
];

const tips = [
  { title: "Best Time to Visit Europe", excerpt: "Spring and early fall offer the best weather and fewer crowds for European travel." },
  { title: "Budget Travel Tips", excerpt: "How to explore the world without breaking the bank — booking hacks included." },
  { title: "Top Beach Destinations 2026", excerpt: "From Maldives to Bali, discover the world's most stunning beach getaways." },
];

const Destinations = () => (
  <PageLayout>
    {/* Banner */}
    <section className="bg-primary py-16 text-center">
      <div className="container mx-auto px-4">
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-primary-foreground mb-3">Explore Top Destinations</h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">Discover the world's most exciting travel destinations and plan your next adventure</p>
      </div>
    </section>

    {/* Destination Cards */}
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((d) => (
          <div key={d.name} className="bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-shadow group">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={d.img} alt={d.name} loading="lazy" width={640} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-display font-semibold text-foreground flex items-center gap-1"><MapPin className="w-4 h-4 text-accent" />{d.name}, {d.country}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-3">{d.desc}</p>
              <Button size="sm" variant="outline" className="w-full">Explore <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Travel Guides */}
    <section className="bg-secondary/50 py-12">
      <div className="container mx-auto px-4">
        <h2 className="font-display font-bold text-2xl text-foreground mb-8 flex items-center gap-2"><BookOpen className="w-6 h-6 text-accent" /> Travel Guides & Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tips.map((t) => (
            <div key={t.title} className="bg-card rounded-xl p-5 card-shadow">
              <h3 className="font-display font-semibold text-foreground mb-2">{t.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{t.excerpt}</p>
              <Button variant="link" className="p-0 h-auto">Read More <ArrowRight className="w-3.5 h-3.5 ml-1" /></Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Destinations;
