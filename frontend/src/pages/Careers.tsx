import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, Users, Heart, TrendingUp, Award, Coffee, Rocket, Target, Zap, Globe } from "lucide-react";

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "New York, NY",
    type: "Full-time",
    description: "We're looking for an experienced Frontend Developer to join our engineering team and help build amazing user experiences.",
    requirements: [
      "5+ years of experience with React and TypeScript",
      "Strong understanding of modern web technologies",
      "Experience with responsive design and accessibility",
      "Excellent problem-solving skills",
    ],
  },
  {
    id: 2,
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: "Full-time",
    description: "Join our product team to define and execute the product strategy for our travel booking platform.",
    requirements: [
      "3+ years of product management experience",
      "Strong analytical and communication skills",
      "Experience in travel or e-commerce industry",
      "Ability to work with cross-functional teams",
    ],
  },
  {
    id: 3,
    title: "UX/UI Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Create beautiful and intuitive user interfaces that delight our customers and drive engagement.",
    requirements: [
      "4+ years of UX/UI design experience",
      "Proficiency in Figma and design systems",
      "Strong portfolio showcasing your work",
      "Understanding of user research methodologies",
    ],
  },
  {
    id: 4,
    title: "Customer Success Manager",
    department: "Customer Support",
    location: "Chicago, IL",
    type: "Full-time",
    description: "Help our customers succeed by providing exceptional support and building lasting relationships.",
    requirements: [
      "2+ years in customer success or support",
      "Excellent communication skills",
      "Problem-solving mindset",
      "Experience with CRM tools",
    ],
  },
  {
    id: 5,
    title: "Data Analyst",
    department: "Analytics",
    location: "Remote",
    type: "Full-time",
    description: "Analyze data to drive insights and help make data-driven decisions across the organization.",
    requirements: [
      "3+ years of data analysis experience",
      "Proficiency in SQL and Python",
      "Experience with data visualization tools",
      "Strong statistical knowledge",
    ],
  },
  {
    id: 6,
    title: "Marketing Specialist",
    department: "Marketing",
    location: "Los Angeles, CA",
    type: "Full-time",
    description: "Drive growth through creative marketing campaigns and strategic initiatives.",
    requirements: [
      "2+ years of digital marketing experience",
      "Knowledge of SEO, SEM, and social media",
      "Strong copywriting skills",
      "Experience with marketing analytics",
    ],
  },
];

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health insurance, dental, and vision coverage for you and your family. We also offer mental health support and wellness programs.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Professional development opportunities, training programs, mentorship, and clear career paths to help you reach your full potential.",
  },
  {
    icon: Coffee,
    title: "Work-Life Balance",
    description: "Flexible working hours, remote work options, generous paid time off, and parental leave to ensure you maintain a healthy work-life balance.",
  },
  {
    icon: Award,
    title: "Competitive Pay",
    description: "Market-leading salaries, performance bonuses, equity options, and annual reviews to ensure you're fairly compensated for your contributions.",
  },
];

const values = [
  {
    icon: Rocket,
    title: "Innovation",
    description: "We encourage creative thinking and experimentation",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work together to achieve common goals",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for the highest quality in everything we do",
  },
  {
    icon: Globe,
    title: "Diversity",
    description: "We celebrate different perspectives and backgrounds",
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=800&fit=crop&q=80"
          alt="Join Our Team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-blue-700/95" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fade-in-down">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Briefcase className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl mb-6 animate-fade-in-up text-white delay-100">
            Join Our Team
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto mb-4 animate-fade-in-up delay-200">
            Help us revolutionize the travel industry and make booking easier for millions of travelers worldwide
          </p>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-8 animate-fade-in-up delay-300">
            Be part of a dynamic team that's passionate about innovation, collaboration, and creating exceptional experiences
          </p>
          <div className="flex flex-wrap gap-8 justify-center items-center animate-fade-in-up delay-400">
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Users className="w-9 h-9 text-white" />
              </div>
              <div className="text-4xl font-bold mb-1 text-white">200+</div>
              <div className="text-white/80 text-sm">Team Members</div>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-9 h-9 text-white" />
              </div>
              <div className="text-4xl font-bold mb-1 text-white">15+</div>
              <div className="text-white/80 text-sm">Countries</div>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-3 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Rocket className="w-9 h-9 text-white" />
              </div>
              <div className="text-4xl font-bold mb-1 text-white">50+</div>
              <div className="text-white/80 text-sm">Open Positions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            <Heart className="w-4 h-4" />
            <span>Why Join Us</span>
          </div>
          <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
            Benefits & Perks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
            We believe in creating an environment where everyone can thrive and do their best work
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
            Our comprehensive benefits package is designed to support your health, growth, and well-being. 
            We invest in our people because we know that when you succeed, we all succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative bg-white dark:bg-card rounded-2xl p-8 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-primary/20 overflow-hidden ${
                index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-blue-600/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 flex items-center justify-center mb-4 group-hover:from-primary group-hover:to-blue-600 group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <benefit.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-down">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              <Zap className="w-4 h-4" />
              <span>Our Values</span>
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
              What We Stand For
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
              Our core values shape our culture and guide how we work together every day
            </p>
            <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
              These principles aren't just words on a wall—they're lived experiences that define who we are 
              and how we approach challenges, celebrate wins, and support each other.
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
        </div>
      </section>

      {/* Open Positions */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            <Briefcase className="w-4 h-4" />
            <span>Open Positions</span>
          </div>
          <h2 className="font-bold text-3xl md:text-4xl mb-4 text-foreground">
            Find Your Perfect Role
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
            Explore our current job openings and take the next step in your career
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto text-sm">
            We're looking for talented individuals who are passionate about travel, technology, and making a difference. 
            Browse through our open positions and find the role that matches your skills and aspirations.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-4">
          {jobs.map((job, index) => (
            <div
              key={job.id}
              className={`bg-white dark:bg-card rounded-2xl card-shadow hover:card-hover-shadow transition-all duration-300 overflow-hidden border border-transparent hover:border-primary/20 ${
                index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl mb-2 text-foreground hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4 text-primary" />
                        {job.department}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-primary" />
                        {job.type}
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                    variant={selectedJob?.id === job.id ? "secondary" : "default"}
                    className="shadow-lg hover:shadow-xl transition-all"
                  >
                    {selectedJob?.id === job.id ? "Close" : "View Details"}
                  </Button>
                </div>

                {selectedJob?.id === job.id && (
                  <div className="mt-6 pt-6 border-t animate-fade-in">
                    <h4 className="font-semibold text-lg mb-3 text-foreground">About the Role</h4>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{job.description}</p>

                    <h4 className="font-semibold text-lg mb-3 text-foreground">Requirements</h4>
                    <ul className="space-y-2 mb-6">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>

                    <Button size="lg" className="w-full md:w-auto shadow-lg hover:shadow-xl transition-all">
                      Apply Now
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Culture Section */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in-left">
              <div className="relative rounded-2xl overflow-hidden card-shadow group">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&h=600&fit=crop&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
            <div className="animate-fade-in-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                <Users className="w-4 h-4" />
                <span>Our Culture</span>
              </div>
              <h2 className="font-bold text-3xl md:text-4xl mb-6 text-foreground">
                A Place Where You Belong
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                At The Book Today, we foster a culture of innovation, collaboration, and continuous learning. 
                We believe in empowering our team members to take ownership, experiment with new ideas, and 
                grow both personally and professionally.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Join us and be part of a team that's passionate about making travel accessible and enjoyable 
                for everyone. We celebrate diversity, encourage creativity, and support each other in achieving 
                our goals while maintaining a healthy work-life balance.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-6 bg-white dark:bg-card rounded-2xl card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Rocket className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-foreground">Innovation</div>
                </div>
                <div className="text-center p-6 bg-white dark:bg-card rounded-2xl card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Users className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-foreground">Collaboration</div>
                </div>
                <div className="text-center p-6 bg-white dark:bg-card rounded-2xl card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <TrendingUp className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-foreground">Growth</div>
                </div>
                <div className="text-center p-6 bg-white dark:bg-card rounded-2xl card-shadow hover:card-hover-shadow transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Target className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-foreground">Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 mb-8">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-scale-in">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Briefcase className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-bold text-3xl md:text-4xl mb-4 text-white">
              Don't See the Right Role?
            </h2>
            <p className="text-white/90 text-lg mb-2 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our team
            </p>
            <p className="text-white/80 text-base mb-8 max-w-2xl mx-auto">
              Send us your resume and we'll keep you in mind for future opportunities. We review all applications 
              and reach out when a position matches your skills and experience.
            </p>
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-xl">
              Send Your Resume
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Careers;
