import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, Users, Heart, TrendingUp, Award, Coffee } from "lucide-react";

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
    description: "Comprehensive health insurance, dental, and vision coverage for you and your family",
    color: "from-red-500 to-pink-600",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Professional development opportunities, training programs, and clear career paths",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Coffee,
    title: "Work-Life Balance",
    description: "Flexible working hours, remote work options, and generous paid time off",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Award,
    title: "Competitive Pay",
    description: "Market-leading salaries, performance bonuses, and equity options",
    color: "from-green-500 to-green-600",
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[450px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop&q=80"
          alt="Join Our Team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-blue-700/90" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-bold text-4xl md:text-5xl mb-4 animate-fade-in text-white">
            Join Our Team
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Help us revolutionize the travel industry and make booking easier for millions of travelers worldwide
          </p>
          <div className="flex flex-wrap gap-8 justify-center items-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1 text-white">200+</div>
              <div className="text-white/80">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1 text-white">15+</div>
              <div className="text-white/80">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1 text-white">50+</div>
              <div className="text-white/80">Open Positions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-bold text-2xl md:text-3xl text-center mb-4 animate-fade-in-down">
          Why Work With Us?
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto animate-fade-in-down" style={{ animationDelay: "0.1s" }}>
          We believe in creating an environment where everyone can thrive and do their best work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative bg-card rounded-2xl p-8 card-shadow hover:card-hover-shadow transition-all duration-500 hover:-translate-y-2 animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} />
              </div>
              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Image */}
        <div className="max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="relative rounded-2xl overflow-hidden card-shadow">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=400&fit=crop&q=80"
              alt="Office environment"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="font-bold text-2xl mb-2">Join a Team That Cares</h3>
                <p className="text-white/90">Experience a workplace where your growth and well-being matter</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-bold text-2xl md:text-3xl text-center mb-4">
            Open Positions
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Explore our current job openings and find your perfect role
          </p>

          <div className="max-w-5xl mx-auto space-y-4">
            {jobs.map((job, index) => (
              <div
                key={job.id}
                className={`bg-card rounded-xl card-shadow hover:card-hover-shadow transition-all duration-300 overflow-hidden animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                      variant={selectedJob?.id === job.id ? "secondary" : "default"}
                    >
                      {selectedJob?.id === job.id ? "Close" : "View Details"}
                    </Button>
                  </div>

                  {selectedJob?.id === job.id && (
                    <div className="mt-6 pt-6 border-t animate-fade-in">
                      <h4 className="font-semibold text-lg mb-3">About the Role</h4>
                      <p className="text-muted-foreground mb-6">{job.description}</p>

                      <h4 className="font-semibold text-lg mb-3">Requirements</h4>
                      <ul className="space-y-2 mb-6">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>

                      <Button size="lg" className="w-full md:w-auto">
                        Apply Now
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1">
            <Users className="w-16 h-16 text-primary mb-6 animate-fade-in" />
            <h2 className="font-bold text-2xl md:text-3xl mb-4 animate-fade-in-down">
              Our Culture
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 animate-fade-in-up">
              At The Book Today, we foster a culture of innovation, collaboration, and continuous learning. 
              We believe in empowering our team members to take ownership, experiment with new ideas, and 
              grow both personally and professionally. Join us and be part of a team that's passionate about 
              making travel accessible and enjoyable for everyone.
            </p>
            <div className="grid grid-cols-2 gap-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-center p-4 bg-card rounded-xl card-shadow">
                <div className="text-3xl mb-2">🚀</div>
                <div className="font-semibold">Innovation</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl card-shadow">
                <div className="text-3xl mb-2">🤝</div>
                <div className="font-semibold">Collaboration</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl card-shadow">
                <div className="text-3xl mb-2">📚</div>
                <div className="font-semibold">Learning</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl card-shadow">
                <div className="text-3xl mb-2">🌟</div>
                <div className="font-semibold">Excellence</div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 animate-fade-in-right">
            <div className="relative rounded-2xl overflow-hidden card-shadow">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">
            Don't See the Right Role?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
            Send Your Resume
          </Button>
        </div>
      </section>
    </PageLayout>
  );
};

export default Careers;
