import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Sparkles,
  Target,
  Eye,
  Heart,
  Lightbulb,
  Shield,
  DollarSign,
  ArrowRight,
  Users,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";

export default function About() {
  const coreValues = [
    {
      icon: Lightbulb,
      title: "Simplicity",
      description: "We keep technology easy to understand, no jargon, just clear solutions.",
    },
    {
      icon: Sparkles,
      title: "Creativity",
      description: "Every business deserves a unique glow that reflects their personality.",
    },
    {
      icon: Shield,
      title: "Trust",
      description: "We value long-term relationships over one-time sales.",
    },
    {
      icon: DollarSign,
      title: "Affordability",
      description: "Digital growth should be accessible to everyone, not just big corporations.",
    },
  ];

  const whyChooseReasons = [
    {
      icon: DollarSign,
      title: "Affordable & Transparent Pricing",
      description: "MSME-friendly packages with no hidden costs",
    },
    {
      icon: Sparkles,
      title: "Custom Designs",
      description: "Every design reflects your unique business personality",
    },
    {
      icon: Users,
      title: "Dedicated MSME Support",
      description: "Personal attention and guidance throughout your journey",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising on quality",
    },
    {
      icon: Heart,
      title: "Reliable Communication",
      description: "Clear updates and responsive support when you need it",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Track record of helping small businesses grow online",
    },
  ];

  const stats = [
    { value: "100+", label: "Happy Clients" },
    { value: "150+", label: "Projects Completed" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "3 Years", label: "Industry Experience" },
  ];

  return (
    <div className="flex flex-col pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10" />
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <Badge variant="secondary" className="mb-6" data-testid="badge-about-hero">
            <Sparkles className="w-4 h-4 mr-2" />
            About WebGlow
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text">
            Where Small Businesses
            <br />
            Shine Online
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're a digital service agency designed to help MSMEs in India build, grow,
            and manage their online presence with ease.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <Card className="p-8 md:p-10 hover-elevate transition-all bg-gradient-to-br from-primary/5 to-transparent">
              <div className="w-14 h-14 rounded-md bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center mb-6 glow-primary">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower small and medium businesses to build strong digital identities,
                compete with bigger brands, and grow confidently online without needing
                a large marketing team or high technical skills.
              </p>
            </Card>

            <Card className="p-8 md:p-10 hover-elevate transition-all bg-gradient-to-br from-accent/5 to-transparent">
              <div className="w-14 h-14 rounded-md bg-gradient-to-br from-accent to-blue-600 flex items-center justify-center mb-6 glow-accent">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become the most trusted digital partner for MSMEs, enabling every local
                business — from street cafés to service startups — to have a strong,
                beautiful, and functional digital presence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-core-values">
              <Heart className="w-4 h-4 mr-2" />
              Core Values
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
              What Drives Us
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="p-6 md:p-8 hover-elevate transition-all duration-300 hover:scale-[1.02] text-center"
                  data-testid={`card-core-value-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose WebGlow */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4" data-testid="badge-why-choose">
              <Sparkles className="w-4 h-4 mr-2" />
              Why Choose WebGlow
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 gradient-text">
              Your Success is Our Success
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              We're not just a service provider, we're your digital growth partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {whyChooseReasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover-elevate transition-all"
                  data-testid={`card-why-choose-${index}`}
                >
                  <Icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-purple-600 to-chart-2">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-lg md:text-xl text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Let's Build Your Digital Presence
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Ready to take your business online? Message us for a free consultation.
          </p>
          <Link href="/messenger">
            <Button size="lg" variant="default" className="glow-primary" data-testid="button-about-cta">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
