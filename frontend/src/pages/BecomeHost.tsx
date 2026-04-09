import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle2,
  BookOpen,
  Settings,
  CreditCard,
  Headphones,
  ArrowRight,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Unsplash CDN URL for become a host banner - property/real estate related
const heroBg = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=800&fit=crop&q=90";

const benefits = [
  {
    icon: BookOpen,
    title: "Get More Bookings",
    desc: "Reach thousands of travelers worldwide and increase your property visibility with our global platform.",
  },
  {
    icon: Settings,
    title: "Easy Management",
    desc: "Simple tools to manage your property, update availability, and handle reservations effortlessly.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "Get paid quickly and securely with our trusted payment system and transparent transaction process.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "We're always here to help you with dedicated support team available round the clock for assistance.",
  },
];

const steps = [
  {
    num: "1",
    title: "Register",
    desc: "Register your property on our platform",
  },
  {
    num: "2",
    title: "Add Details",
    desc: "Add photos, descriptions, and pricing",
  },
  {
    num: "3",
    title: "Start Booking",
    desc: "Start receiving bookings from travelers",
  },
];

const BecomeHost = () => {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Application Submitted!",
      description: "We'll review your application and get back to you soon.",
    });
  };

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative min-h-[520px] flex items-center overflow-hidden">
        <img
          src={heroBg}
          alt="Become a host banner"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 container mx-auto px-4 py-24 text-center">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl lg:text-6xl text-primary-foreground mb-4">
            List Your Property &<br />
            Start Earning Today
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Reach thousands of travelers worldwide and grow your business.
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-primary hover:bg-white/90 rounded-full"
            onClick={() =>
              document
                .getElementById("host-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Become a Host Now <ArrowRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b) => (
            <div key={b.title} className="text-center p-5">
              <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <b.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">
                {b.title}
              </h3>
              <p className="text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-secondary/50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="font-display font-bold text-2xl text-foreground text-center mb-8">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {steps.map((s) => (
              <div
                key={s.num}
                className="bg-card rounded-xl p-6 text-center card-shadow"
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg mb-3">
                  {s.num}
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="host-form" className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto bg-card rounded-2xl p-6 md:p-8 card-shadow">
          <h2 className="font-display font-bold text-xl text-foreground mb-6 text-center">
            Host Registration Form
          </h2>
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                Application Submitted Successfully!
              </h3>
              <p className="text-muted-foreground">
                We'll review your application and contact you within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input placeholder="Full Name" required />
              <Input type="email" placeholder="Email" required />
              <Input type="tel" placeholder="Phone Number" required />
              <Input placeholder="Property Name" required />
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hotel">Hotel</SelectItem>
                  <SelectItem value="homestay">Homestay</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="Location" required />
              <Input
                type="number"
                placeholder="Number of Rooms"
                min={1}
                required
              />
              <Textarea placeholder="Description" rows={4} required />
              <Button type="submit" className="w-full" size="lg">
                Submit Application
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-12">
        <div className="bg-primary rounded-2xl p-8 text-center">
          <h2 className="font-display font-bold text-2xl text-primary-foreground mb-3">
            Join The Book Today & Grow Your Business
          </h2>
          <p className="text-primary-foreground/70 mb-5">
            Start earning from your property today
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full">
            Get Started
          </Button>
        </div>
      </section>
    </PageLayout>
  );
};

export default BecomeHost;
