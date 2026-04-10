import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Globe, Users, Award, Plane, Heart, Shield, Clock, Target, MapPin, Star, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { value: "10M+", label: "Happy Travelers", icon: Users },
  { value: "150+", label: "Countries", icon: Globe },
  { value: "500K+", label: "Hotels Worldwide", icon: MapPin },
  { value: "24/7", label: "Customer Support", icon: Clock },
];

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description: "We put our customers at the heart of everything we do, ensuring exceptional service and support.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your data and payments are protected with industry-leading security measures.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We continuously innovate to provide the best booking experience with cutting-edge technology.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every interaction, from search to booking to support.",
  },
];

const milestones = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Founded with a vision to simplify travel booking for everyone.",
  },
  {
    year: "2019",
    title: "Global Expansion",
    description: "Expanded to 50+ countries, serving millions of travelers worldwide.",
  },
  {
    year: "2021",
    title: "Award Recognition",
    description: "Received 'Best Travel Platform' award for innovation and customer service.",
  },
  {
    year: "2023",
    title: "10 Million Users",
    description: "Reached the milestone of 10 million happy travelers using our platform.",
  },
  {
    year: "2026",
    title: "Leading the Industry",
    description: "Became one of the top travel booking platforms globally with AI-powered features.",
  },
];

const features = [
  {
    title: "Best Price Guarantee",
    description: "Find the lowest prices or we'll refund the difference",
    icon: Star,
  },
  {
    title: "Secure Booking",
    description: "Your data is protected with industry-leading encryption",
    icon: Shield,
  },
  {
    title: "24/7 Support",
    description: "Our team is always here to help you anytime, anywhere",
    icon: Clock,
  },
  {
    title: "Easy Cancellation",
    description: "Flexible cancellation policies for peace of mind",
    icon: CheckCircle,
  },
];

const AboutUs = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1920&h=800&fit=crop&q=80"
          alt="Travel the World"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-blue-700/95" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fade-in-down">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-in-up text-white delay-100">
            About The Book Today
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto mb-4 animate-fade-in-up delay-200">
            Making travel accessible, affordable, and enjoyable for everyone around the world
          </p>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto animate-fade-in-up delay-300">
            Your trusted partner in discovering amazing destinations, booking seamless journeys, and creating unforgettable memories since 2018
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-down">
            <h2 className="font-bold text-2xl md:text-3xl mb-3 text-foreground">
              Our Impact in Numbers
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These numbers represent the trust millions of travelers place in us every day. We're proud to serve a global community and continuously grow together.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary/10 to-blue-600/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-blue-600/20 transition-all duration-300 group-hover:scale-110 shadow-lg group-hover:shadow-xl">
                  <stat.icon className="w-9 h-9 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-105 transition-transform">{stat.value}</div>
                <div className="text-muted-foreground font-medium text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden card-shadow group">
              <img
                src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&h=600&fit=crop&q=80"
                alt="Team Collaboration"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
          <div className="animate-fade-in-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              <Award className="w-4 h-4" />
              <span>Our Story</span>
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-6 text-foreground">
              Connecting Travelers Worldwide Since 2018
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Founded in 2018, The Book Today was born from a simple idea: travel booking should be easy, 
              transparent, and accessible to everyone. What started as a small startup with a passionate team 
              has grown into a global platform serving millions of travelers across 150+ countries.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              We've built strong partnerships with thousands of airlines, hotels, car rental companies, and 
              service providers worldwide to bring you the best deals and seamless booking experiences. Our 
              advanced technology platform ensures secure transactions, real-time availability, and instant confirmations.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Our mission is to make your travel dreams a reality, one booking at a time. Whether you're planning 
              a business trip, family vacation, or solo adventure, we're here to support you every step of the way 
              with 24/7 customer service and expert travel guidance.
            </p>
            <Button asChild size="lg" className="group shadow-lg hover:shadow-xl transition-all">
              <Link to="/careers">
                Join Our Journey
                <Plane className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-down">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              <Star className="w-4 h-4" />
              <span>Why Choose Us</span>
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
              Experience the Difference
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              Discover what makes us the preferred choice for millions of travelers worldwide
            </p>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
              We combine cutting-edge technology with personalized service to deliver an unmatched booking experience. 
              From competitive pricing to round-the-clock support, we're committed to making your travel planning effortless and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group bg-white dark:bg-card rounded-2xl p-6 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-primary/20 ${
                  index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 flex items-center justify-center mb-4 group-hover:from-primary group-hover:to-blue-600 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            <Heart className="w-4 h-4" />
            <span>Our Core Values</span>
          </div>
          <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
            What Drives Us Forward
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
            The principles that guide everything we do and shape our commitment to you
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
            Our values aren't just words on a page—they're the foundation of how we operate, make decisions, 
            and serve our customers every single day. These principles ensure we stay true to our mission while 
            continuously evolving to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group relative bg-white dark:bg-card rounded-2xl p-8 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-primary/20 animate-fade-in-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-blue-600/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 flex items-center justify-center mx-auto mb-4 group-hover:from-primary group-hover:to-blue-600 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-down">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              <Clock className="w-4 h-4" />
              <span>Our Journey</span>
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
              Milestones That Define Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              From humble beginnings to global success - our story of growth and innovation
            </p>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
              Every milestone represents countless hours of dedication, innovation, and most importantly, 
              the trust you've placed in us. Here's how we've evolved to become your preferred travel partner.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline Line - Center aligned */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/40 transform -translate-x-1/2" />

              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative mb-12 ${
                    index % 2 === 0 ? "pr-1/2 text-right animate-fade-in-left" : "pl-1/2 ml-auto animate-fade-in-right"
                  }`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex items-start">
                    {/* Timeline Dot - Positioned higher */}
                    <div className="absolute left-1/2 top-2 w-6 h-6 bg-gradient-to-br from-primary to-blue-600 rounded-full transform -translate-x-1/2 ring-4 ring-white dark:ring-background z-10 hover:scale-125 transition-transform duration-300 shadow-lg" />

                    <div className={`${index % 2 === 0 ? "mr-16" : "ml-16"}`}>
                      <div className="bg-white dark:bg-card rounded-2xl p-6 card-shadow hover:card-hover-shadow transition-all duration-300 group hover:-translate-y-1 border border-transparent hover:border-primary/20">
                        <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full text-sm font-semibold mb-3 group-hover:scale-105 transition-transform shadow-md">
                          {milestone.year}
                        </div>
                        <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors">{milestone.title}</h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in-down">
          <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
            Our Mission & Vision
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            These aren't just statements—they're our compass, guiding every decision we make and every feature we build. 
            They represent our commitment to transforming the way people experience travel.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-primary to-blue-700 text-white rounded-3xl p-10 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in-left group overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="font-bold text-2xl md:text-3xl mb-4">Our Mission</h2>
              <p className="text-white/90 text-lg leading-relaxed mb-4">
                To empower travelers worldwide by providing a seamless, transparent, and affordable booking 
                platform that makes every journey memorable. We're committed to breaking down barriers and 
                making travel accessible to everyone.
              </p>
              <p className="text-white/80 text-base leading-relaxed">
                Through innovative technology, strategic partnerships, and unwavering dedication to customer 
                satisfaction, we strive to be the bridge between your travel dreams and reality.
              </p>
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-3xl p-10 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in-right group overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="font-bold text-2xl md:text-3xl mb-4">Our Vision</h2>
              <p className="text-white/90 text-lg leading-relaxed mb-4">
                To become the world's most trusted and innovative travel platform, where technology meets 
                human touch. We envision a future where booking travel is as simple as a few clicks, yet 
                personalized to each traveler's unique needs.
              </p>
              <p className="text-white/80 text-base leading-relaxed">
                We're building a world where distance is no longer a barrier, where every destination is within 
                reach, and where travel enriches lives and connects cultures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Website Primary Blue */}
      <section className="bg-primary py-20 mb-8">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-scale-in">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-white">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/90 text-lg mb-2 max-w-2xl mx-auto">
              Join millions of travelers who trust us for their booking needs
            </p>
            <p className="text-white/80 text-base mb-8 max-w-2xl mx-auto">
              Whether you're planning your next adventure or need assistance with travel arrangements, 
              our team is here to help you every step of the way. Let's make your travel dreams come true!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" asChild className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-xl">
                <Link to="/">Start Booking</Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300">
                <Link to="/contact-us">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AboutUs;
