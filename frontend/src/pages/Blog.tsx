import { useState, useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Calendar, User, ArrowRight, Tag, TrendingUp } from "lucide-react";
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
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(6);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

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

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = regularPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(regularPosts.length / postsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePostsPerPageChange = (value: number) => {
    setPostsPerPage(value);
    setCurrentPage(1);
  };

  return (
    <PageLayout>
      {/* Hero Section - Top to Bottom Animation */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=1920&h=600&fit=crop&q=80"
          alt="Travel Blog"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-blue-700/95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptLTEyIDZjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-white/90" />
            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-4 text-white">
              Travel Blog
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Discover travel tips, destination guides, and inspiring stories from around the world
            </p>
          </div>

          {/* Search Bar */}
          <div className={`max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 pr-6 h-16 text-base bg-white text-gray-900 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-white/50 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Horizontal Scroll Removed, Grid Layout */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts - Left to Right Animation */}
      {selectedCategory === "All Posts" && !searchQuery && (
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <h2 className={`font-bold text-3xl md:text-4xl mb-12 text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {featuredPosts.map((post, index) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1.5 bg-blue-100 text-primary rounded-full text-sm font-bold">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500 font-medium">{post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-2xl md:text-3xl mb-4 text-gray-900 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-2 text-base leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        <span className="font-medium">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts - Right to Left Animation */}
      <section className="bg-white py-20 mb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`font-bold text-3xl md:text-4xl text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {selectedCategory === "All Posts" ? "Latest Articles" : selectedCategory}
            </h2>
            <div className="flex items-center gap-4">
              <span className={`text-gray-600 font-medium transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                {regularPosts.length} {regularPosts.length === 1 ? "article" : "articles"}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <select
                  value={postsPerPage}
                  onChange={(e) => handlePostsPerPageChange(Number(e.target.value))}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value={5}>5</option>
                  <option value={6}>6</option>
                  <option value={8}>8</option>
                  <option value={9}>9</option>
                  <option value={12}>12</option>
                </select>
              </div>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl">
              <Search className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500 text-lg">No articles found. Try a different search or category.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
                {currentPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Tag className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold text-primary">{post.category}</span>
                        <span className="text-sm text-gray-500 ml-auto">{post.readTime}</span>
                      </div>
                      <h3 className="font-bold text-xl mb-3 text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-1.5">
                          <User className="w-4 h-4" />
                          <span className="font-medium">{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      currentPage === 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-white text-gray-700 hover:bg-primary hover:text-white shadow-md hover:shadow-lg"
                    }`}
                  >
                    Previous
                  </button>
                  
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                          currentPage === pageNumber
                            ? "bg-primary text-white shadow-lg scale-110"
                            : "bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      currentPage === totalPages
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-white text-gray-700 hover:bg-primary hover:text-white shadow-md hover:shadow-lg"
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter Section - Bottom to Top Animation */}
      <section className="bg-white py-20 mb-16">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-12 text-center shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-white">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
              Get the latest travel tips, destination guides, and exclusive deals delivered to your inbox
            </p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-14 bg-white text-gray-900 border-0 rounded-xl shadow-lg text-base px-6"
              />
              <Button className="h-14 bg-white text-primary hover:bg-gray-50 font-bold text-base px-8 rounded-xl shadow-lg whitespace-nowrap transition-all hover:scale-105">
                Subscribe
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
