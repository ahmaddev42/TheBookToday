import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown, BookOpen, CreditCard, Plane, Shield } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: "Booking",
    question: "How do I book a flight?",
    answer: "To book a flight, simply enter your departure and destination cities, select your travel dates, choose the number of passengers, and click 'Search'. You'll see a list of available flights with prices. Select your preferred flight and follow the checkout process to complete your booking.",
  },
  {
    category: "Booking",
    question: "Can I book hotels and flights together?",
    answer: "Yes! We offer package deals that combine flights and hotels at discounted rates. Look for the 'Package Deals' option on our homepage or select both services during your search to see bundled offers.",
  },
  {
    category: "Booking",
    question: "How far in advance can I book?",
    answer: "You can book flights up to 11 months in advance and hotels up to 18 months in advance. We recommend booking early to get the best prices and availability, especially during peak travel seasons.",
  },
  {
    category: "Payment",
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), debit cards, PayPal, Apple Pay, and Google Pay. All transactions are secured with 256-bit SSL encryption.",
  },
  {
    category: "Payment",
    question: "Is it safe to enter my credit card information?",
    answer: "Absolutely! We use industry-standard SSL encryption and PCI DSS compliance to protect your payment information. Your credit card details are never stored on our servers and are processed through secure payment gateways.",
  },
  {
    category: "Payment",
    question: "Can I pay in installments?",
    answer: "Yes, we offer flexible payment plans for bookings over $500. You can choose to pay in 3, 6, or 12 monthly installments with approved credit. Select the installment option during checkout to see if you qualify.",
  },
  {
    category: "Cancellation",
    question: "What is your cancellation policy?",
    answer: "Cancellation policies vary by airline, hotel, and service provider. Most bookings can be cancelled within 24 hours for a full refund. After that, cancellation fees may apply. Check your booking confirmation email for specific cancellation terms.",
  },
  {
    category: "Cancellation",
    question: "How do I cancel my booking?",
    answer: "Log into your account, go to 'My Bookings', select the booking you want to cancel, and click 'Cancel Booking'. Follow the prompts to complete the cancellation. You'll receive a confirmation email once processed.",
  },
  {
    category: "Cancellation",
    question: "When will I receive my refund?",
    answer: "Refunds are typically processed within 7-10 business days after cancellation approval. The time it takes for the refund to appear in your account depends on your bank or credit card company, usually 5-7 business days.",
  },
  {
    category: "Account",
    question: "How do I create an account?",
    answer: "Click on 'Sign Up' in the top right corner, enter your email address, create a password, and fill in your basic information. You'll receive a verification email to activate your account.",
  },
  {
    category: "Account",
    question: "I forgot my password. What should I do?",
    answer: "Click on 'Forgot Password' on the login page, enter your registered email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
  },
  {
    category: "Account",
    question: "Can I change my email address?",
    answer: "Yes, log into your account, go to 'Account Settings', click 'Edit Profile', and update your email address. You'll need to verify the new email address before the change takes effect.",
  },
];

const categories = [
  { name: "Booking", icon: BookOpen, color: "from-blue-500 to-blue-600" },
  { name: "Payment", icon: CreditCard, color: "from-green-500 to-green-600" },
  { name: "Cancellation", icon: Plane, color: "from-orange-500 to-orange-600" },
  { name: "Account", icon: Shield, color: "from-purple-500 to-purple-600" },
];

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 animate-fade-in">
            Help Center
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Find answers to your questions and get the support you need
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-bold text-2xl md:text-3xl text-center mb-8 animate-fade-in-down">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((cat, index) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
              className={`group relative bg-card rounded-xl p-6 card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 animate-fade-in-up ${
                selectedCategory === cat.name ? "ring-2 ring-primary" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-center">{cat.name}</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                {faqs.filter((f) => f.category === cat.name).length} articles
              </p>
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-2xl">
              {selectedCategory ? `${selectedCategory} Questions` : "Frequently Asked Questions"}
            </h2>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-primary hover:underline text-sm"
              >
                View All
              </button>
            )}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No results found. Try a different search term.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={`faq-${faq.category}-${index}`}
                  className="bg-card rounded-xl card-shadow hover:card-hover-shadow transition-all duration-300 overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-secondary/30 transition-colors group"
                  >
                    <div className="flex-1 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className="font-semibold text-base md:text-lg group-hover:text-primary transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        openIndex === index 
                          ? "bg-primary text-white rotate-180" 
                          : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                      }`}>
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </div>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    {openIndex === index && (
                      <div className="px-6 pb-5 pt-2 border-t animate-fade-in">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Need Help */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">Still Need Help?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our support team is here to help you 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Contact Support
            </a>
            <a
              href="mailto:support@thebooktoday.com"
              className="inline-flex items-center justify-center px-8 py-3 bg-white dark:bg-card text-foreground rounded-lg hover:bg-gray-50 dark:hover:bg-secondary transition-colors font-medium card-shadow"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default HelpCenter;
