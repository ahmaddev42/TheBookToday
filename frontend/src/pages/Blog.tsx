import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Hidden Gems in Europe You Must Visit in 2026",
    excerpt: "Discover breathtaking destinations off the beaten path that offer authentic experiences and stunning landscapes without the tourist crowds.",
    category: "Destinations",
    author: "Sarah Mitchell",
    date: "March 15, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&h=500&fit=crop&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Ultimate Guide to Budget Travel: Save Money Without Sacrificing Experience",
    excerpt: "Learn proven strategies to travel the world on a budget, from finding cheap flights to scoring amazing accommodation deals.",
    category: "Travel Tips",
    author: "Michael Chen",
    date: "March 12, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop&q=80",
    featured: true,
  },
  {
    id: 3,
    title: "Best Time to Visit Southeast Asia: A Month-by-Month Guide",
    excerpt: "Plan your perfect Southeast Asian adventure with our comprehensive guide to weather, festivals, and peak seasons.",
    category: "Travel Planning",
    author: "Emily Rodriguez",
    date: "March 10, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Digital Nomad Essentials: Top 15 Cities for Remote Work",
    excerpt: "Explore the best cities around the world that offer great wifi, affordable living, and vibrant communities for digital nomads.",
    category: "Digital Nomad",
    author: "David Kim",
    date: "March 8, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Sustainable Travel: How to Reduce Your Carbon Footprint",
    excerpt: "Make a positive impact on the planet with these eco-friendly travel tips and sustainable tourism practices.",
    category: "Sustainable Travel",
    author: "Lisa Anderson",
    date: "March 5, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 6,
    title: "Family Travel Made Easy: Tips for Stress-Free Vacations with Kids",
    excerpt: "Expert advice on planning, packing, and enjoying memorable family trips that everyone will love.",
    category: "Family Travel",
    author: "Jennifer Taylor",
    date: "March 3, 2026",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 7,
    title: "Food Lover's Guide to Italy: Must-Try Dishes in Every Region",
    excerpt: "Embark on a culinary journey through Italy and discover authentic regional specialties from north to south.",
    category: "Food & Culture",
    author: "Marco Rossi",
    date: "March 1, 2026",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 8,
    title: "Solo Travel Safety: Essential Tips for First-Time Solo Travelers",
    excerpt: "Stay safe and confident on your solo adventures with these practical safety tips and destination recommendations.",
    category: "Solo Travel",
    author: "Alex Thompson",
    date: "February 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=500&fit=crop&q=80",
  },
  {
    id: 9,
    title: "Photography Tips: Capture Stunning Travel Photos Like a Pro",
    excerpt: "Master the art of travel photography with these expert tips on composition, lighting, and storytelling.",
    category: "Photography",
    author: "Chris Martinez",
    date: "February 25, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&h=500&fit=crop&q=80",
  },
];

const categories = [
  "All Posts",
  "Destinations",
  "Travel Tips",
  "Travel Planning",
  "Digital Nomad",
  "Sustainable Travel",
  "Family Travel",
  "Food & Culture",
  "Solo Travel",
  "Photography",
];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Posts");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Posts" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=1920&h=600&fit=crop&q=80"
          alt="Travel Blog"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-blue-700/90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 animate-fade-in text-white">
            Travel Blog
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Discover travel tips, destination guides, and inspiring stories from around the world
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white dark:bg-background border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-md"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === "All Posts" && !searchQuery && (
        <section className="container mx-auto px-4 py-16">
          <h2 className="font-bold text-2xl md:text-3xl mb-8 animate-fade-in-down">
            Featured Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className={`group relative bg-card rounded-2xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-bold text-2xl md:text-3xl">
            {selectedCategory === "All Posts" ? "Latest Articles" : selectedCategory}
          </h2>
          <span className="text-muted-foreground">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No articles found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className={`group bg-card rounded-xl overflow-hidden card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold text-primary">{post.category}</span>
                    <span className="text-xs text-muted-foreground ml-auto">{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Get the latest travel tips, destination guides, and exclusive deals delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-12 bg-white text-foreground"
            />
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90 whitespace-nowrap">
              Subscribe
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
