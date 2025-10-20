import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  MessageCircle,
  Send,
  LogOut,
  Sparkles,
  Loader2,
} from "lucide-react";
import type { Message } from "@shared/schema";

export default function Messenger() {
  const { user, loading: authLoading, setUser } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [messageText, setMessageText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch messages
  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const response = await fetch(`/api/messages?userId=${user?.id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      return response.json();
    },
  });

  // Create user mutation
  const createUserMutation = useMutation({
    mutationFn: async (data: {
      email: string;
      phoneNumber: string;
    }) => {
      const response = await apiRequest("POST", "/api/user", data);
      return response;
    },
    onSuccess: (userData: any) => {
      setUser(userData);
      toast({
        title: "Welcome!",
        description: "You can now start messaging.",
      });
    },
    onError: (error: any) => {
      const errorMessage = error?.message || "Failed to authenticate";
      const isPhoneMismatch = errorMessage.includes("Phone number does not match");
      
      toast({
        title: isPhoneMismatch ? "Authentication Failed" : "Error",
        description: isPhoneMismatch 
          ? "This email is already registered with a different phone number. Please use the correct phone number."
          : errorMessage,
        variant: "destructive",
      });
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("POST", "/api/messages", {
        userId: user?.id,
        content,
        isFromAdmin: false,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setMessageText("");
    },
  });

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle user registration
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (phoneNumber.length < 10) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid 10-digit phone number.",
        variant: "destructive",
      });
      return;
    }

    await createUserMutation.mutateAsync({ email, phoneNumber });
  };

  // Handle send message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    await sendMessageMutation.mutateAsync(messageText.trim());
  };

  // Handle sign out
  const handleSignOut = () => {
    setUser(null);
    setEmail("");
    setPhoneNumber("");
    toast({
      title: "Signed out",
      description: "You've been signed out successfully.",
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Registration screen
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10 p-4">
        <Card className="w-full max-w-md p-8 glass bg-card/80">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 glow-primary">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 gradient-text">
              WebGlow Messenger
            </h1>
            <p className="text-muted-foreground">
              Enter your details to start messaging
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-auth-email"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 1234567890"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
                minLength={10}
                data-testid="input-phone-number"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter your 10-digit phone number
              </p>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full glow-primary"
              disabled={createUserMutation.isPending}
              data-testid="button-auth-submit"
            >
              {createUserMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Starting...
                </>
              ) : (
                "Start Messaging"
              )}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  // Messenger interface
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-purple-500/5 to-chart-2/10 pt-16 md:pt-20">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <Card className="p-4 md:p-6 mb-6 glass bg-card/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold">WebGlow Support</h1>
                <Badge variant="secondary" className="text-xs">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5" />
                  Online
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium">{user.email}</p>
                <p className="text-xs text-muted-foreground">{user.phoneNumber}</p>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleSignOut}
                data-testid="button-sign-out"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Messages */}
        <Card className="h-[calc(100vh-280px)] md:h-[calc(100vh-300px)] flex flex-col glass bg-card/80">
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
            {messagesLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : messages && messages.length > 0 ? (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isFromAdmin ? "justify-start" : "justify-end"
                    }`}
                    data-testid={`message-${message.id}`}
                  >
                    <div
                      className={`max-w-[80%] md:max-w-[70%] rounded-lg px-4 py-3 ${
                        message.isFromAdmin
                          ? "bg-muted text-foreground"
                          : "bg-gradient-to-br from-primary to-accent text-white glow-primary"
                      }`}
                    >
                      <p className="text-sm md:text-base break-words">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          message.isFromAdmin
                            ? "text-muted-foreground"
                            : "text-white/70"
                        }`}
                      >
                        {new Date(message.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageCircle className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  Start a conversation
                </h3>
                <p className="text-muted-foreground">
                  Send a message to get started. We'll respond shortly!
                </p>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 md:p-6">
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <Input
                type="text"
                placeholder="Type your message..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-1"
                disabled={sendMessageMutation.isPending}
                data-testid="input-message-text"
              />
              <Button
                type="submit"
                size="icon"
                className="glow-primary flex-shrink-0"
                disabled={sendMessageMutation.isPending || !messageText.trim()}
                data-testid="button-send-message"
              >
                {sendMessageMutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
