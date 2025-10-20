import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  ArrowRight,
  Send,
} from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@webglow.digital",
      link: "mailto:hello@webglow.digital",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 12345 67890",
      link: "tel:+911234567890",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "India",
      link: null,
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon-Fri: 9AM-6PM IST",
      link: null,
    },
  ];

  return (
    <div className="flex flex-col pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10" />
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <Badge variant="secondary" className="mb-6" data-testid="badge-contact-hero">
            <Sparkles className="w-4 h-4 mr-2" />
            Get in Touch
          </Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text">
            Let's Start a
            <br />
            Conversation
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? Want to learn more about our services? We're here to help!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Contact Information
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Reach out through any of these channels. We typically respond within 24 hours.
              </p>

              <div className="space-y-6 mb-10">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const content = (
                    <Card
                      key={index}
                      className="p-6 hover-elevate transition-all"
                      data-testid={`card-contact-${index}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{info.title}</h3>
                          <p className="text-muted-foreground">{info.value}</p>
                        </div>
                      </div>
                    </Card>
                  );

                  if (info.link) {
                    return (
                      <a
                        key={index}
                        href={info.link}
                        className="block"
                        data-testid={`link-contact-${index}`}
                      >
                        {content}
                      </a>
                    );
                  }

                  return content;
                })}
              </div>

              <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Prefer to chat?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Our personal messenger is the fastest way to get in touch. Sign in and start a conversation now!
                </p>
                <Link href="/messenger">
                  <Button
                    size="default"
                    variant="default"
                    className="w-full glow-primary"
                    data-testid="button-contact-messenger-link"
                  >
                    Open Messenger
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </div>

            {/* Messenger CTA */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="p-8 md:p-10 bg-gradient-to-br from-primary via-purple-600 to-chart-2 text-white border-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                    <MessageCircle className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Message Us Directly
                  </h2>
                  <p className="text-white/90 text-lg mb-8 leading-relaxed">
                    Get instant responses to your questions through our personal messenger.
                    Sign in with email and start chatting!
                  </p>

                  <ul className="space-y-3 mb-8">
                    {[
                      "Instant messaging with our team",
                      "Secure email authentication",
                      "View your conversation history",
                      "Get personalized responses",
                    ].map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm">✓</span>
                        </div>
                        <span className="text-white/90">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/messenger">
                    <Button
                      size="lg"
                      variant="default"
                      className="w-full bg-white text-primary hover:bg-white/90 glow-accent min-h-14"
                      data-testid="button-contact-start-messaging"
                    >
                      Start Messaging Now
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="mt-6 p-6">
                <h3 className="font-semibold mb-3">Why Message Us?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Faster than email responses</li>
                  <li>• Keep track of your conversation</li>
                  <li>• Share ideas and requirements easily</li>
                  <li>• Get quotes and consultations</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview or Additional Info */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
            Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're ready to start a project or just exploring options,
            we're happy to chat and answer any questions you have.
          </p>
          <Link href="/messenger">
            <Button size="lg" variant="default" className="glow-primary" data-testid="button-contact-faq-cta">
              Ask Us Anything
              <MessageCircle className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
