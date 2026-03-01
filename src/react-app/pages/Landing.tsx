import { Link } from "react-router";
import { Brain, Sparkles, Shield, BarChart3, Users, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { useEffect } from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center neon-glow-cyan">
            <Brain className="w-6 h-6 text-background" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
            NeuroLedger
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
          <a href="#partners" className="text-muted-foreground hover:text-foreground transition-colors">Partners</a>
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link to="/customer">Customer</Link>
          </Button>
          <Button asChild className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-background font-semibold">
            <Link to="/brand">Brand Login</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-neon-cyan/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-neon-purple/20 blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-neon-pink/15 blur-3xl animate-pulse-slow" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-neon-cyan" />
          <span className="text-sm text-muted-foreground">AI-Powered Loyalty Intelligence</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          <span className="block text-foreground">Turning Transactions into</span>
          <span className="block bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent animate-gradient">
            Intelligent, Trust-Based
          </span>
          <span className="block text-foreground">Experiences</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          NeuroLedger Labs harnesses explainable AI to deliver hyper-personalized rewards, 
          transparent decision-making, and actionable insights for brands and customers alike.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button asChild size="lg" className="bg-gradient-to-r from-neon-cyan to-neon-purple hover:opacity-90 text-background font-semibold px-8 py-6 text-lg rounded-xl neon-glow-cyan">
            <Link to="/customer" className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Login as Customer
              <ChevronRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-neon-purple/50 hover:bg-neon-purple/10 px-8 py-6 text-lg rounded-xl">
            <Link to="/brand" className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Login as Brand
              <ChevronRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { value: "98%", label: "AI Accuracy" },
            { value: "2.4x", label: "Retention Boost" },
            { value: "50K+", label: "Active Users" },
            { value: "100%", label: "Transparent" },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-xl p-4">
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "Personalized Rewards",
      description: "AI analyzes behavior patterns to deliver rewards that truly resonate with each customer.",
      gradient: "from-neon-cyan to-blue-500",
    },
    {
      icon: Shield,
      title: "Explainable AI",
      description: "Every recommendation comes with transparent reasoning—no black boxes here.",
      gradient: "from-neon-purple to-pink-500",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Real-time insights into customer behavior, churn prediction, and campaign performance.",
      gradient: "from-neon-pink to-orange-500",
    },
    {
      icon: Zap,
      title: "Instant Engagement",
      description: "Dynamic reward triggers respond to customer actions in real-time.",
      gradient: "from-green-400 to-neon-cyan",
    },
  ];

  return (
    <section id="features" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Intelligent Features
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built for the future of loyalty—where AI meets transparency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group glass rounded-2xl p-6 hover:border-neon-cyan/30 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const partners = [
    { name: "Campus Store", emoji: "🎓" },
    { name: "Event Arena", emoji: "🎪" },
    { name: "Fashion Hub", emoji: "👗" },
    { name: "Tech Vault", emoji: "💻" },
    { name: "Fitness Zone", emoji: "💪" },
  ];

  return (
    <section id="partners" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent" />
      
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Partner Ecosystem</h2>
          <p className="text-muted-foreground">Trusted by leading brands worldwide</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {partners.map((partner, i) => (
            <div
              key={i}
              className="glass rounded-xl px-6 py-4 flex items-center gap-3 hover:border-neon-cyan/30 transition-all"
            >
              <span className="text-2xl">{partner.emoji}</span>
              <span className="font-medium">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="about" className="relative py-16 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <Brain className="w-6 h-6 text-background" />
              </div>
              <span className="text-xl font-bold">NeuroLedger Labs</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Revolutionizing loyalty programs with transparent AI and intelligent rewards.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/customer" className="block hover:text-foreground transition-colors">Customer Dashboard</Link>
              <Link to="/brand" className="block hover:text-foreground transition-colors">Brand Dashboard</Link>
              <a href="#features" className="block hover:text-foreground transition-colors">Features</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>hello@neuroledger.ai</p>
              <p>Built for Hackathon 2024</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2024 NeuroLedger Labs. AI-Powered Loyalty Intelligence Platform.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  useEffect(() => {
    // Load Space Grotesk font
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PartnersSection />
      <Footer />
    </div>
  );
}
