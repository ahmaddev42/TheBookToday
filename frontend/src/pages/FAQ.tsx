import { useState, useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown, BookOpen, CreditCard, Plane, Shield, MessageCircleQuestion } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  // Booking FAQs
  {
    category: "Booking",
    question: "How do I book a flight on your website?",
    answer: "Booking a flight is simple! Enter your departure city, destination, travel dates, and number of passengers in the search form. Click 'Search Flights' to view available options. Select your preferred flight, review the details, and proceed to checkout. You'll receive a confirmation email with your booking details and e-ticket.",
  },
  {
    category: "Booking",
    question: "Can I book flights and hotels together?",
    answer: "Yes! We offer package deals that combine flights and hotels at discounted rates. When searching, select the 'Flight + Hotel' option to see bundled packages. You can save up to 30% compared to booking separately. All package bookings are managed in one convenient reservation.",
  },
  {
    category: "Booking",
    question: "How far in advance should I book my flight?",
    answer: "For the best prices, we recommend booking domestic flights 3-6 weeks in advance and international flights 2-3 months ahead. You can book flights up to 11 months in advance. Early booking typically offers better availability and lower fares, especially during peak travel seasons.",
  },
  {
    category: "Booking",
    question: "Can I book a flight for someone else?",
    answer: "Absolutely! When filling out passenger information during checkout, simply enter the traveler's details instead of your own. Make sure the name matches their government-issued ID exactly. You can use your own email and payment method for the booking confirmation.",
  },
  {
    category: "Booking",
    question: "What information do I need to book a flight?",
    answer: "You'll need: passenger names (as they appear on ID), date of birth, contact information (email and phone), and payment details. For international flights, you may also need passport information. Have this ready before starting your booking to ensure a smooth process.",
  },
  {
    category: "Booking",
    question: "Do you offer group bookings?",
    answer: "Yes! For groups of 10 or more passengers, please contact our group booking team for special rates and dedicated support. Group bookings often receive discounts and flexible payment options. Email us at groups@thebooktoday.com or call our support line.",
  },

  // Payment FAQs
  {
    category: "Payment",
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), debit cards, PayPal, Apple Pay, and Google Pay. All transactions are secured with 256-bit SSL encryption and PCI DSS compliance to protect your financial information.",
  },
  {
    category: "Payment",
    question: "Is it safe to enter my credit card information?",
    answer: "Yes, absolutely! We use industry-standard SSL encryption and are PCI DSS compliant. Your credit card details are never stored on our servers and are processed through secure payment gateways. We also offer additional security through 3D Secure verification for eligible cards.",
  },
  {
    category: "Payment",
    question: "Can I pay in installments?",
    answer: "Yes! We offer flexible payment plans for bookings over $500. Choose to pay in 3, 6, or 12 monthly installments with approved credit. Select the installment option during checkout to check eligibility. Interest rates and terms vary based on your credit approval.",
  },
  {
    category: "Payment",
    question: "When will my card be charged?",
    answer: "Your payment method is charged immediately upon booking confirmation. For some hotels and car rentals, you may see a pre-authorization hold that converts to a full charge closer to your travel date. Check your booking confirmation email for specific payment timing details.",
  },
  {
    category: "Payment",
    question: "Can I use multiple payment methods for one booking?",
    answer: "Currently, we accept one payment method per booking. However, you can use gift cards or travel credits in combination with a credit/debit card. If you need to split payment across multiple cards, please contact our customer support team for assistance.",
  },

  // Cancellation FAQs
  {
    category: "Cancellation",
    question: "What is your cancellation policy?",
    answer: "Cancellation policies vary by airline, hotel, and service provider. Most bookings can be cancelled within 24 hours of purchase for a full refund. After 24 hours, cancellation fees may apply based on the fare type and provider terms. Always review the specific cancellation policy shown during booking.",
  },
  {
    category: "Cancellation",
    question: "How do I cancel my booking?",
    answer: "Log into your account and go to 'My Bookings'. Select the reservation you want to cancel and click 'Cancel Booking'. Follow the prompts to complete the cancellation. You'll receive a confirmation email once processed. Refunds are issued according to the cancellation policy.",
  },
  {
    category: "Cancellation",
    question: "When will I receive my refund?",
    answer: "Refunds are typically processed within 7-10 business days after cancellation approval. The time for funds to appear in your account depends on your bank or credit card company, usually 5-7 additional business days. You'll receive an email notification when the refund is processed.",
  },
  {
    category: "Cancellation",
    question: "Can I get travel insurance for my booking?",
    answer: "Yes! We highly recommend travel insurance to protect your investment. During checkout, you can add comprehensive travel insurance that covers trip cancellations, medical emergencies, lost baggage, and more. Insurance must be purchased within 24 hours of your initial booking.",
  },
  {
    category: "Cancellation",
    question: "What if I need to change my flight instead of canceling?",
    answer: "You can modify most bookings through 'My Bookings' in your account. Select 'Change Flight' and search for new dates or destinations. Change fees and fare differences may apply depending on the airline and ticket type. Some flexible fares allow free changes.",
  },

  // Account FAQs
  {
    category: "Account",
    question: "How do I create an account?",
    answer: "Click 'Sign Up' in the top right corner of our website. Enter your email address, create a secure password, and fill in your basic information (name, phone number). You'll receive a verification email - click the link to activate your account and start booking!",
  },
  {
    category: "Account",
    question: "I forgot my password. What should I do?",
    answer: "Click 'Forgot Password' on the login page and enter your registered email address. We'll send you a secure password reset link. Click the link in the email and create a new password. For security, the reset link expires after 24 hours.",
  },
  {
    category: "Account",
    question: "Can I change my email address?",
    answer: "Yes! Log into your account, go to 'Account Settings', click 'Edit Profile', and update your email address. You'll need to verify the new email address by clicking a confirmation link we send. Your old email remains active until verification is complete.",
  },
  {
    category: "Account",
    question: "How do I view my booking history?",
    answer: "Log into your account and click on 'My Bookings' or 'Trip History'. You'll see all your past and upcoming reservations with full details. You can filter by date, destination, or booking status. Download receipts and itineraries directly from this page.",
  },
  {
    category: "Account",
    question: "Can I save my payment information for faster checkout?",
    answer: "Yes! During checkout, select 'Save payment method for future bookings'. Your card information is securely encrypted and stored according to PCI DSS standards. You can manage saved payment methods in your account settings and remove them anytime.",
  },
  {
    category: "Account",
    question: "Do you have a loyalty or rewards program?",
    answer: "Yes! Join our rewards program to earn points on every booking. Points can be redeemed for discounts on future travel. Members also get exclusive deals, early access to sales, and priority customer support. Sign up is free in your account settings.",
  },
];

const categories = [
  { name: "Booking", icon: BookOpen, color: "bg-blue-500" },
  { name: "Payment", icon: CreditCard, color: "bg-blue-600" },
  { name: "Cancellation", icon: Plane, color: "bg-blue-700" },
  { name: "Account", icon: Shield, color: "bg-blue-800" },
];

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
      {/* Hero Section - Top to Bottom Animation */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptLTEyIDZjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <MessageCircleQuestion className="w-16 h-16 mx-auto mb-6 text-white/90" />
            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Find quick answers to common questions about booking, payments, cancellations, and your account
            </p>
          </div>

          {/* Search Bar - Fade in with delay */}
          <div className={`max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 pr-6 h-16 text-base bg-white text-gray-900 border-0 rounded-2xl shadow-xl focus:ring-2 focus:ring-white/50 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Left to Right Animation */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className={`font-bold text-3xl md:text-4xl text-center mb-4 text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            Browse by Category
          </h2>
          <p className={`text-center text-gray-600 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            Select a category to filter questions and find answers faster
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {categories.map((cat, index) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  selectedCategory === cat.name ? "ring-4 ring-primary shadow-2xl scale-105" : ""
                } ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <cat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 text-center mb-2">{cat.name}</h3>
                <p className="text-sm text-gray-500 text-center">
                  {faqs.filter((f) => f.category === cat.name).length} questions
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs - Right to Left Animation with Real-time Filtering */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className={`font-bold text-3xl md:text-4xl text-gray-900 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                {selectedCategory ? `${selectedCategory} Questions` : "All Questions"}
              </h2>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="text-primary hover:text-blue-700 font-semibold text-sm transition-colors flex items-center gap-2"
                >
                  View All
                </button>
              )}
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
                <MessageCircleQuestion className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 text-lg">No results found. Try a different search term.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={`faq-${faq.category}-${index}`}
                    className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-blue-50 transition-colors group"
                    >
                      <div className="flex-1 pr-6">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-primary px-3 py-1 bg-blue-100 rounded-full">
                            {faq.category}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg md:text-xl text-gray-900 group-hover:text-primary transition-colors">
                          {faq.question}
                        </h3>
                      </div>
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          openIndex === index 
                            ? "bg-primary text-white rotate-180 shadow-lg" 
                            : "bg-blue-100 text-primary group-hover:bg-primary group-hover:text-white"
                        }`}>
                          <ChevronDown className="w-5 h-5" />
                        </div>
                      </div>
                    </button>

                    <div
                      className={`transition-all duration-500 ease-in-out ${
                        openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {openIndex === index && (
                        <div className="px-8 pb-6 pt-2 border-t border-gray-100">
                          <p className="text-gray-600 leading-relaxed text-base">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Need Help - Bottom to Top Animation */}
      <section className="bg-white py-20 mb-16">
        <div className="container mx-auto px-4">
          <div className={`max-w-4xl mx-auto bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-12 text-center shadow-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-white">Can't Find Your Answer?</h2>
            <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
              Our support team is ready to help you with any questions or concerns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/help-center"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-xl hover:bg-gray-50 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105"
              >
                Visit Help Center
              </a>
              <a
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-800 text-white rounded-xl hover:bg-blue-900 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default FAQ;
