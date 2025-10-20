import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Users,
  ShoppingBag,
  Coffee,
  Palette,
  Briefcase,
  Star,
  Heart,
} from "lucide-react";

export default function Portfolio() {
  const portfolioItems = [
    {
      client: "Fashion Boutique Bihar",
      industry: "Retail & E-commerce",
      icon: ShoppingBag,
      description:
        "A beautiful e-commerce website with Instagram integration for a local fashion boutique looking to expand online.",
      results: [
        "300% increase in online inquiries",
        "5,000+ monthly website visitors",
        "Seamless Instagram shop integration",
        "Mobile-first design for easy browsing",
      ],
      metrics: {
        growth: "300%",
        visitors: "5K+",
        rating: "5.0",
      },
      services: ["Website Design", "E-commerce", "Social Media Integration"],
    },
    {
      client: "Café Connect Chain",
      industry: "Food & Beverage",
      icon: Coffee,
      description:
        "Complete brand refresh and social media management for a growing café chain across 3 cities.",
      results: [
        "5x social media engagement increase",
        "2,000+ new followers in 3 months",
        "Consistent brand identity across locations",
        "Daily content creation and posting",
      ],
      metrics: {
        growth: "500%",
        followers: "2K+",
        rating: "4.9",
      },
      services: ["Social Media Management", "Content Creation"],
    },
    {
      client: "Creative Studio by Priya",
      industry: "Creative Services",
      icon: Palette,
      description:
        "Portfolio website with booking system for a freelance designer to showcase work and get clients.",
      results: [
        "Professional web presence in 7 days",
        "Online booking system integrated",
        "50+ project inquiries in first month",
        "Showcase of 30+ design projects",
      ],
      metrics: {
        delivery: "7 Days",
        inquiries: "50+",
        rating: "5.0",
      },
      services: ["Website Design", "Portfolio Showcase", "Booking System"],
    },
    {
      client: "TechStart Solutions",
      industry: "IT Services",
      icon: Briefcase,
      description:
        "Corporate website and LinkedIn management for a B2B IT services startup targeting enterprises.",
      results: [
        "Professional corporate identity",
        "Lead generation through website",
        "LinkedIn growth of 1,000+ connections",
        "B2B client acquisition funnel",
      ],
      metrics: {
        leads: "100+",
        connections: "1K+",
        rating: "4.8",
      },
      services: ["Website Development", "LinkedIn Management", "Brand Strategy"],
    },
    {
      client: "Wellness Hub",
      industry: "Health & Wellness",
      icon: Heart,
      description:
        "Website and social presence for a yoga studio expanding from offline to online classes.",
      results: [
        "Online class booking system",
        "200+ active class bookings monthly",
        "Instagram growth to 3,000 followers",
        "Hybrid online-offline model",
      ],
      metrics: {
        bookings: "200+",
        followers: "3K+",
        rating: "5.0",
      },
      services: ["Website Design", "Booking System", "Social Media"],
    },
    {
      client: "Local Artisan Market",
      industry: "Handicrafts",
      icon: Sparkles,
      description:
        "E-commerce platform for local artisans to sell handmade products directly to customers.",
      results: [
        "Multi-vendor marketplace setup",
        "30+ artisans onboarded",
        "₹5L+ monthly sales",
        "Direct customer connections",
      ],
      metrics: {
        vendors: "30+",
        sales: "₹5L+",
        rating: "4.9",
      },
      services: ["E-commerce Platform", "Vendor Management", "Payment Integration"],
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "Fashion Boutique Bihar",
      quote:
        "WebGlow transformed our business! We went from a small local shop to serving customers across India. The website is beautiful and easy to manage.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      business: "Creative Studio",
      quote:
        "I got my portfolio website in just 7 days! It's exactly what I wanted - clean, professional, and it's bringing in clients consistently.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      business: "Café Connect",
      quote:
        "The social media management service is a game-changer. Our engagement is through the roof and we can focus on making great coffee!",
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10" />
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <Badge variant="secondary" className="mb-6" data-testid="badge-portfolio-hero">
            <Sparkles className="w-4 h-4 mr-2" />
            Our Portfolio
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text">
            Real Results for
            <br />
            Real Businesses
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            See how we've helped MSMEs across India grow their digital presence
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {portfolioItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="p-8 md:p-10 hover-elevate transition-all duration-300 hover:scale-[1.02]"
                  data-testid={`card-portfolio-item-${index}`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <Badge variant="secondary" className="mb-3">
                        {item.industry}
                      </Badge>
                      <h2 className="text-2xl md:text-3xl font-bold mb-2">
                        {item.client}
                      </h2>
                    </div>
                    <div className="w-14 h-14 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {Object.entries(item.metrics).map(([key, value], idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-primary">
                          {value}
                        </div>
                        <div className="text-xs text-muted-foreground capitalize">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Key Results:</h3>
                    <ul className="space-y-2">
                      {item.results.map((result, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.services.map((service, idx) => (
                      <Badge key={idx} variant="outline">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-testimonials">
              <Users className="w-4 h-4 mr-2" />
              Testimonials
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              What Our Clients Say
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 hover-elevate transition-all"
                data-testid={`card-testimonial-${index}`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.business}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-purple-600 to-chart-2">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
            Let's create something amazing together. Start a conversation today.
          </p>
          <Link href="/messenger">
            <Button
              size="lg"
              variant="default"
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 glow-accent min-h-14"
              data-testid="button-portfolio-cta"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
