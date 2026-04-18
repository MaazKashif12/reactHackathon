import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Sparkles, Clock, Users, CheckCircle2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { toast } from "@/hooks/use-toast";
import { getCurrentUser, getRequests, updateRequest, updateUser } from "@/lib/storage";
import { summarize } from "@/lib/ai";
import type { HelpRequest } from "@/types";

const RequestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [req, setReq] = useState<HelpRequest | null>(null);
  const user = getCurrentUser();

  useEffect(() => {
    const found = getRequests().find((r) => r.id === id);
    if (!found) navigate("/explore");
    else setReq(found);
  }, [id, navigate]);

  if (!req || !user) return null;

  const isAuthor = req.authorId === user.id;
  const isHelper = req.helpers.includes(user.id);

  const handleHelp = () => {
    if (isHelper) return;
    const updated: HelpRequest = {
      ...req,
      helpers: [...req.helpers, user.id],
      status: req.status === "open" ? "in-progress" : req.status,
    };
    updateRequest(updated);
    setReq(updated);
    toast({ title: "Thank you!", description: "You're now helping with this request." });
  };

  const handleSolve = () => {
    const updated: HelpRequest = { ...req, status: "solved" };
    updateRequest(updated);
    setReq(updated);
    // give helpers contribution credit
    updated.helpers.forEach((helperId) => {
      const allUsers = JSON.parse(localStorage.getItem("helplytics_users") || "[]");
      const helper = allUsers.find((u: any) => u.id === helperId);
      if (helper) {
        updateUser({
          ...helper,
          contributions: (helper.contributions || 0) + 1,
          trustScore: Math.min(100, (helper.trustScore || 50) + 2),
        });
      }
    });
    toast({ title: "Marked as solved", description: "Helpers earned contribution credit." });
  };

  const urgencyColor =
    req.urgency === "high" ? "bg-destructive/15 text-destructive border-destructive/30"
    : req.urgency === "medium" ? "bg-warning/15 text-warning border-warning/30"
    : "bg-success/15 text-success border-success/30";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="container-page py-8 flex-1 max-w-3xl mx-auto w-full">
        <Link to="/explore" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-smooth">
          <ArrowLeft className="h-4 w-4" /> Back to explore
        </Link>

        <div className="rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-8 shadow-elegant">
          <div className="flex items-start justify-between gap-3 mb-4">
            <h1 className="font-display text-2xl md:text-3xl font-bold leading-tight">{req.title}</h1>
            <Badge variant="outline" className={`${urgencyColor} border capitalize shrink-0`}>
              {req.urgency}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-6">
            <Badge variant="secondary">{req.category}</Badge>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {new Date(req.createdAt).toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" /> {req.helpers.length} helping
            </span>
            <span>by <span className="text-foreground">{req.authorName}</span></span>
          </div>

          {/* AI Summary */}
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold">AI Summary</span>
            </div>
            <p className="text-sm text-muted-foreground italic">"{summarize(req.description, 180)}"</p>
          </div>

          <div className="prose prose-invert max-w-none mb-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Full description</h3>
            <p className="text-foreground/90 whitespace-pre-line leading-relaxed">{req.description}</p>
          </div>

          {req.tags.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {req.tags.map((t) => (
                  <Badge key={t} variant="secondary">#{t}</Badge>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-border/60 bg-secondary/30 p-4 mb-6">
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
              <Heart className="h-4 w-4 text-accent" /> Helpers ({req.helpers.length})
            </h3>
            {req.helpers.length === 0 ? (
              <p className="text-sm text-muted-foreground">Be the first to help.</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {req.helpers.length} {req.helpers.length === 1 ? "person is" : "people are"} working on this.
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {!isAuthor && req.status !== "solved" && (
              <Button variant="hero" onClick={handleHelp} disabled={isHelper} className="flex-1">
                <Heart className="h-4 w-4" />
                {isHelper ? "You're helping" : "I can help"}
              </Button>
            )}
            {isAuthor && req.status !== "solved" && (
              <Button variant="accent" onClick={handleSolve} className="flex-1">
                <CheckCircle2 className="h-4 w-4" /> Mark as solved
              </Button>
            )}
            {req.status === "solved" && (
              <div className="flex-1 flex items-center justify-center gap-2 rounded-md bg-success/15 text-success border border-success/30 py-2.5 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" /> This request has been solved
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestDetail;
