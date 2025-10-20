import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Sparkles,
  Monitor,
  Hash,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Smartphone,
  Search,
  MessageSquare,
  Layout,
  Zap,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Monitor,
      title: "Website Design & Development",
      description:
        "Create a stunning online presence with custom websites that convert visitors into customers.",
      features: [
        "Responsive Design - Perfect on all devices",
        "SEO Optimized - Rank higher on Google",
        "Fast Loading - Keep visitors engaged",
        "Custom Design - Reflect your brand identity",
        "E-commerce Integration - Sell online easily",
        "Content Management - Update with ease",
      ],
      process: [
        "Discovery & Planning",
        "Design Mockups",
        "Development & Testing",
        "Launch & Training",
      ],
      icon2: Globe2,
    },
    {
      icon: Hash,
      title: "Social Media Management",
      description:
        "Stay consistent and engaging across all platforms while you focus on your business.",
      features: [
        "Content Creation - Eye-catching posts & graphics",
        "Content Calendar - Strategic planning & scheduling",
        "Community Management - Engage with your audience",
        "Analytics & Reporting - Track your growth",
        "Platform Expertise - Instagram, Facebook, LinkedIn",
        "Caption Writing - Compelling copy that converts",
      ],
      process: [
        "Brand Analysis",
        "Content Strategy",
        "Creation & Scheduling",
        "Monitor & Optimize",
      ],
      icon2: MessageSquare,
    },
  ];

  const additionalServices = [
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your visibility on search engines and attract more organic traffic.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Consulting",
      description: "Get expert advice on mobile strategies for your business growth.",
    },
    {
      icon: Layout,
      title: "UI/UX Design",
      description: "Create intuitive and beautiful user experiences that delight customers.",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed up your website and improve user experience significantly.",
    },
  ];

  return (
    <div className="flex flex-col pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10" />
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <Badge variant="secondary" className="mb-6" data-testid="badge-services-hero">
            <Sparkles className="w-4 h-4 mr-2" />
            Our Services
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text">
            Everything You Need
            <br />
            to Shine Online
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions designed specifically for MSMEs in India
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 space-y-16 md:space-y-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            const Icon2 = service.icon2;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center ${
                  !isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={isEven ? "order-1" : "lg:order-2"}>
                  <Card className="p-8 md:p-10 hover-elevate transition-all bg-gradient-to-br from-card to-card/50">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <Icon2 className="w-12 h-12 text-primary/30" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold mb-4">What's Included:</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </div>

                <div className={isEven ? "order-2" : "lg:order-1"}>
                  <Card className="p-8 hover-elevate transition-all">
                    <h3 className="text-2xl font-semibold mb-6">Our Process</h3>
                    <div className="space-y-4">
                      {service.process.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-4"
                          data-testid={`process-step-${index}-${idx}`}
                        >
                          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div className="text-lg font-medium">{step}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <Link href="/messenger">
                        <Button
                          size="lg"
                          variant="default"
                          className="w-full glow-primary"
                          data-testid={`button-service-cta-${index}`}
                        >
                          Get Started
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-additional-services">
              <Sparkles className="w-4 h-4 mr-2" />
              More Services
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              We've Got You Covered
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Additional services to help your business thrive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover-elevate transition-all text-center"
                  data-testid={`card-additional-service-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-purple-600 to-chart-2">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Let's Discuss Your Project
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
            Not sure which service you need? Message us and we'll help you find the perfect solution.
          </p>
          <Link href="/messenger">
            <Button
              size="lg"
              variant="default"
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 glow-accent min-h-14"
              data-testid="button-services-cta"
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
