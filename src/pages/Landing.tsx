import { Link } from "react-router-dom";
import { Sparkles, Users, MessageSquare, TrendingUp, ArrowRight, Zap, Target, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="container-page pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium mb-6">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>AI-powered community support platform</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Get help. Give help.{" "}
            <span className="text-gradient-primary">Grow together.</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Helplytics connects students who need support with skilled community members
            who can guide them — powered by smart AI suggestions.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/auth?mode=signup">
                Start Helping <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="glass" size="lg" asChild>
              <Link to="/explore">Browse Requests</Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
          {[
            { icon: Users, label: "Active members", value: "12,400+" },
            { icon: MessageSquare, label: "Requests solved", value: "8,900+" },
            { icon: Heart, label: "Helpers online", value: "320" },
            { icon: TrendingUp, label: "Trust score avg", value: "94%" },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-4 text-center">
              <s.icon className="h-5 w-5 mx-auto mb-2 text-primary-glow" />
              <div className="font-display font-bold text-xl">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container-page py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Built for real <span className="text-gradient-accent">collaboration</span>
          </h2>
          <p className="text-muted-foreground">
            Everything you need to ask, offer help, and track contributions in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Zap,
              title: "Post in seconds",
              desc: "Create a help request with AI-suggested category, tags, and urgency level.",
            },
            {
              icon: Target,
              title: "Smart matching",
              desc: "Filter requests by skills, urgency and category to find the ones you can solve.",
            },
            {
              icon: Heart,
              title: "Earn trust",
              desc: "Track your contributions and grow your trust score by helping others.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-border/60 bg-gradient-card p-6 shadow-card transition-smooth hover:border-primary/40 hover:shadow-elegant"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-primary mb-4 shadow-glow">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16">
        <div className="rounded-2xl bg-gradient-primary p-8 md:p-12 text-center shadow-elegant">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
            Ready to join the community?
          </h2>
          <p className="text-primary-foreground/85 mb-6 max-w-xl mx-auto">
            Sign up in seconds — no credit card, no fluff. Just helpful humans.
          </p>
          <Button variant="glass" size="lg" asChild>
            <Link to="/auth?mode=signup">
              Create your account <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
