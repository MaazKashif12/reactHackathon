import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, MessageSquare, CheckCircle2, Heart, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatCard } from "@/components/StatCard";
import { RequestCard } from "@/components/RequestCard";
import { getCurrentUser, getRequests, seedDemoData } from "@/lib/storage";
import type { HelpRequest, User } from "@/types";

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<HelpRequest[]>([]);

  useEffect(() => {
    seedDemoData();
    setUser(getCurrentUser());
    setRequests(getRequests());
  }, []);

  if (!user) return null;

  const myRequests = requests.filter((r) => r.authorId === user.id);
  const helping = requests.filter((r) => r.helpers.includes(user.id));
  const openCount = requests.filter((r) => r.status === "open").length;
  const recent = requests.slice(0, 4);

  // AI insight: top categories with open requests
  const catCount: Record<string, number> = {};
  requests.filter((r) => r.status === "open").forEach((r) => {
    catCount[r.category] = (catCount[r.category] || 0) + 1;
  });
  const topCategory = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="container-page py-8 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">
              Welcome, <span className="text-gradient-primary">{user.name.split(" ")[0]}</span>
            </h1>
            <p className="text-muted-foreground mt-1">Here's what's happening in your community.</p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/create">
              <Plus className="h-4 w-4" /> New request
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={MessageSquare} label="Open requests" value={openCount} accent="primary" />
          <StatCard icon={Heart} label="My requests" value={myRequests.length} accent="accent" />
          <StatCard icon={CheckCircle2} label="I'm helping" value={helping.length} accent="success" />
          <StatCard icon={TrendingUp} label="Trust score" value={`${user.trustScore}%`} accent="warning" />
        </div>

        {/* AI Insight */}
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 mb-8">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-accent shrink-0">
              <Sparkles className="h-4 w-4 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-semibold mb-1">AI Insight</h3>
              <p className="text-sm text-muted-foreground">
                {topCategory
                  ? `Most open requests are in "${topCategory[0]}" (${topCategory[1]} active). Your skills could be useful here!`
                  : "No active trends yet — be the first to post a request."}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold">Recent requests</h2>
          <Link to="/explore" className="text-sm text-primary-glow hover:underline flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="rounded-xl border border-border/60 bg-gradient-card p-10 text-center">
            <p className="text-muted-foreground mb-4">No requests yet.</p>
            <Button variant="hero" asChild>
              <Link to="/create">Create the first one</Link>
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {recent.map((r) => (
              <RequestCard key={r.id} req={r} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
