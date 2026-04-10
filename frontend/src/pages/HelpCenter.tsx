import { useState, useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Search, HelpCircle, Mail, Phone, MessageCircle, FileText, Video, Headphones } from "lucide-react";
import { Link } from "react-router-dom";

interface HelpResource {
  title: string;
  description: string;
  icon: any;
  link: string;
  color: string;
}

const helpResources: HelpResource[] = [
  {
    title: "FAQs",
    description: "Browse frequently asked questions about bookings, payments, and more",
    icon: MessageCircle,
    link: "/faq",
    color: "bg-blue-500",
  },
  {
    title: "Contact Support",
    description: "Get in touch with our customer support team for personalized assistance",
    icon: Headphones,
    link: "/contact-us",
    color: "bg-blue-600",
  },
  {
    title: "Email Us",
    description: "Send us an email and we'll respond within 24 hours",
    icon: Mail,
    link: "mailto:support@thebooktoday.com",
    color: "bg-blue-700",
  },
  {
    title: "Call Us",
    description: "Speak directly with our support team - available 24/7",
    icon: Phone,
    link: "tel:+1234567890",
    color: "bg-blue-800",
  },
  {
    title: "Help Articles",
    description: "Read detailed guides and tutorials on using our platform",
    icon: FileText,
    link: "/help-center#articles",
    color: "bg-blue-500",
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step video guides for common tasks",
    icon: Video,
    link: "/help-center#videos",
    color: "bg-blue-600",
  },
];

const popularTopics = [
  { title: "How to book a flight", link: "/faq" },
  { title: "Cancellation policy", link: "/faq" },
  { title: "Payment methods", link: "/faq" },
  { title: "Refund process", link: "/faq" },
  { title: "Account management", link: "/faq" },
  { title: "Travel insurance", link: "/faq" },
];

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredResources = helpResources.filter((resource) =>
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageLayout>
      {/* Hero Section - Top to Bottom Animation */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptLTEyIDZjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <HelpCircle className="w-16 h-16 mx-auto mb-6 text-white/90" />
            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
              Help Center
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Find the support and resources you need for a smooth travel experience
            </p>
          </div>

          {/* Search Bar - Fade in with delay */}
          <div className={`max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for help resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 pr-6 h-16 text-base bg-white text-gray-900 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-white/50 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Resources - Grid Animation */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className={`font-bold text-3xl md:text-4xl text-center mb-4 text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            How Can We Help You?
          </h2>
          <p className={`text-center text-gray-600 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            Choose from our support options to get the assistance you need
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredResources.map((resource, index) => (
              resource.link.startsWith('http') || resource.link.startsWith('mailto') || resource.link.startsWith('tel') ? (
                <a
                  key={resource.title}
                  href={resource.link}
                  className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  <div className={`w-16 h-16 rounded-2xl ${resource.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <resource.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{resource.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {resource.description}
                  </p>
                </a>
              ) : (
                <Link
                  key={resource.title}
                  to={resource.link}
                  className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  <div className={`w-16 h-16 rounded-2xl ${resource.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <resource.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{resource.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {resource.description}
                  </p>
                </Link>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className={`font-bold text-3xl md:text-4xl text-center mb-4 text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              Popular Topics
            </h2>
            <p className={`text-center text-gray-600 mb-12 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              Quick links to commonly searched topics
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularTopics.map((topic, index) => (
                <Link
                  key={topic.title}
                  to={topic.link}
                  className={`flex items-center gap-4 bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-x-2 group ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <MessageCircle className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                    {topic.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Bottom to Top Animation */}
      <section className="bg-white py-20 mb-16">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-12 text-center shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-white">Need More Help?</h2>
            <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
              Our support team is available 24/7 to assist you with any questions or concerns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-xl hover:bg-gray-50 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                Contact Support
              </a>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-800 text-white rounded-xl hover:bg-blue-900 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default HelpCenter;
