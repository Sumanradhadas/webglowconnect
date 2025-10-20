import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Monitor,
  Hash,
  TrendingUp,
  Users,
  Star,
  ArrowRight,
  CheckCircle2,
  Globe,
  Zap,
  Heart,
  DollarSign,
} from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: Monitor,
      title: "Website Design & Development",
      description:
        "Custom, responsive, and visually stunning websites that reflect your business identity and convert visitors into customers.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Custom Design"],
    },
    {
      icon: Hash,
      title: "Social Media Management",
      description:
        "From content planning to posting, we help you stay consistent and engaging across Instagram, Facebook, and LinkedIn.",
      features: ["Content Creation", "Scheduling", "Analytics", "Community Management"],
    },
  ];

  const portfolioHighlights = [
    {
      client: "Fashion Boutique Bihar",
      industry: "Retail",
      result: "300% increase in online inquiries",
      description: "Beautiful e-commerce website with Instagram integration",
    },
    {
      client: "Local Café Chain",
      industry: "Food & Beverage",
      result: "5x social media engagement",
      description: "Complete brand refresh and social media management",
    },
    {
      client: "Freelance Designer",
      industry: "Creative Services",
      result: "Professional web presence in 7 days",
      description: "Portfolio website with booking system",
    },
  ];

  const whyChoose = [
    { icon: DollarSign, title: "Affordable Pricing", desc: "Transparent, MSME-friendly rates" },
    { icon: Zap, title: "Fast Delivery", desc: "Quick turnaround without compromising quality" },
    { icon: Heart, title: "Dedicated Support", desc: "Personal attention to every project" },
    { icon: Globe, title: "No Jargon", desc: "Clear communication, just results" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-chart-2 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 py-20 text-center">
          <Badge
            variant="secondary"
            className="mb-6 text-sm md:text-base px-4 py-2 bg-white/20 backdrop-blur-sm text-white border-white/30"
            data-testid="badge-hero-tagline"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Empowering MSMEs in India
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Glow Up Your
            <br />
            <span className="inline-block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200">
              Digital Presence
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Beautiful websites and social media management for small businesses.
            Affordable, creative, and results-driven.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/messenger">
              <Button
                size="lg"
                variant="default"
                className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 glow-accent min-h-14"
                data-testid="button-hero-get-started"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 min-h-14"
                data-testid="button-hero-view-work"
              >
                View Our Work
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-8 justify-center items-center text-white/90">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span className="text-sm md:text-base">
                <strong className="font-bold">100+</strong> Happy Clients
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span className="text-sm md:text-base">
                <strong className="font-bold">4.9/5</strong> Rating
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm md:text-base">
                <strong className="font-bold">300%</strong> Avg. Growth
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-services-section">
              <Sparkles className="w-4 h-4 mr-2" />
              Our Services
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
              What We Do
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything your business needs to shine online
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-6 md:p-8 hover-elevate transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-card to-card/50"
                  data-testid={`card-service-${index}`}
                >
                  <div className="w-14 h-14 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 glow-primary">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline" data-testid="button-view-all-services">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose WebGlow */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-why-choose-section">
              <Sparkles className="w-4 h-4 mr-2" />
              Why Choose Us
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
              Built for Small Businesses
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              We understand the challenges MSMEs face and deliver solutions that work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="p-6 text-center hover-elevate transition-all"
                  data-testid={`card-why-choose-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-portfolio-section">
              <Sparkles className="w-4 h-4 mr-2" />
              Success Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
              Real Results for Real Businesses
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              See how we've helped businesses like yours grow online
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {portfolioHighlights.map((project, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all duration-300 hover:scale-[1.02]"
                data-testid={`card-portfolio-${index}`}
              >
                <Badge variant="secondary" className="mb-4">
                  {project.industry}
                </Badge>
                <h3 className="text-2xl font-semibold mb-3">{project.client}</h3>
                <div className="text-3xl font-bold text-primary mb-4">
                  {project.result}
                </div>
                <p className="text-muted-foreground">{project.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button size="lg" variant="default" className="glow-primary" data-testid="button-view-portfolio">
                View Full Portfolio
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-purple-600 to-chart-2">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Glow Up?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
            Let's build something amazing together. Message us today and get a free consultation.
          </p>
          <Link href="/messenger">
            <Button
              size="lg"
              variant="default"
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 glow-accent min-h-14"
              data-testid="button-cta-start-conversation"
            >
              Start a Conversation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
