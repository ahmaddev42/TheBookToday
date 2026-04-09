import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Globe, Users, Award, TrendingUp, Heart, Shield, Zap, Target } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { value: "10M+", label: "Happy Travelers" },
  { value: "150+", label: "Countries" },
  { value: "500K+", label: "Hotels Worldwide" },
  { value: "24/7", label: "Customer Support" },
];

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description: "We put our customers at the heart of everything we do, ensuring exceptional service and support.",
    color: "from-red-500 to-pink-600",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your data and payments are protected with industry-leading security measures.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We continuously innovate to provide the best booking experience with cutting-edge technology.",
    color: "from-yellow-500 to-orange-600",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every interaction, from search to booking to support.",
    color: "from-green-500 to-green-600",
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

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&q=80",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&q=80",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&q=80",
  },
  {
    name: "David Kim",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&q=80",
  },
];

const AboutUs = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=700&fit=crop&q=80"
          alt="About Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-blue-700/90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-4 animate-fade-in text-white">
            About The Book Today
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Making travel accessible, affordable, and enjoyable for everyone around the world
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fade-in-left">
            <div className="relative rounded-2xl overflow-hidden card-shadow">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&q=80"
                alt="Our Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="animate-fade-in-right">
            <Globe className="w-12 h-12 text-primary mb-4" />
            <h2 className="font-bold text-3xl md:text-4xl mb-4">Our Story</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Founded in 2018, The Book Today was born from a simple idea: travel booking should be easy, 
              transparent, and accessible to everyone. What started as a small startup has grown into a 
              global platform serving millions of travelers.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              We've built partnerships with thousands of airlines, hotels, and service providers worldwide 
              to bring you the best deals and seamless booking experiences. Our mission is to make your 
              travel dreams a reality, one booking at a time.
            </p>
            <Button asChild size="lg">
              <Link to="/careers">Join Our Journey</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-bold text-3xl md:text-4xl text-center mb-4 animate-fade-in-down">
            Our Values
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto animate-fade-in-down" style={{ animationDelay: "0.1s" }}>
            The principles that guide everything we do
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group relative bg-card rounded-2xl p-6 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0">
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
                </div>
                <div className="relative text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-bold text-3xl md:text-4xl text-center mb-4 animate-fade-in-down">
          Our Journey
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto animate-fade-in-down" style={{ animationDelay: "0.1s" }}>
          Key milestones in our growth story
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-1/2" />

            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative mb-12 animate-fade-in-up ${
                  index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 md:gap-0">
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 ring-4 ring-background z-10" />

                  <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? "md:mr-16" : "md:ml-16"}`}>
                    <div className="bg-card rounded-xl p-6 card-shadow hover:card-hover-shadow transition-all duration-300">
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-3">
                        {milestone.year}
                      </div>
                      <h3 className="font-bold text-xl mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-bold text-3xl md:text-4xl text-center mb-4 animate-fade-in-down">
            Meet Our Leadership
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto animate-fade-in-down" style={{ animationDelay: "0.1s" }}>
            The passionate team driving our vision forward
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="group text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl card-shadow group-hover:card-hover-shadow transition-all duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-blue-700 text-white rounded-2xl p-8 md:p-10 card-shadow animate-fade-in-left">
            <Award className="w-12 h-12 mb-4" />
            <h2 className="font-bold text-2xl md:text-3xl mb-4">Our Mission</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              To empower travelers worldwide by providing a seamless, transparent, and affordable booking 
              platform that makes every journey memorable. We're committed to breaking down barriers and 
              making travel accessible to everyone.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-2xl p-8 md:p-10 card-shadow animate-fade-in-right">
            <TrendingUp className="w-12 h-12 mb-4" />
            <h2 className="font-bold text-2xl md:text-3xl mb-4">Our Vision</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              To become the world's most trusted and innovative travel platform, where technology meets 
              human touch. We envision a future where booking travel is as simple as a few clicks, yet 
              personalized to each traveler's unique needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Users className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-bold text-3xl md:text-4xl mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join millions of travelers who trust us for their booking needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" asChild className="bg-white text-primary hover:bg-white/90">
              <Link to="/">Start Booking</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white/10">
              <Link to="/contact-us">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default AboutUs;
