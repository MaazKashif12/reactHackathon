import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { getUsers, saveUsers, setCurrentUser } from "@/lib/storage";
import type { User, UserRole } from "@/types";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(
    (searchParams.get("mode") as "login" | "signup") || "login",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("both");
  const navigate = useNavigate();

  useEffect(() => {
    const m = searchParams.get("mode");
    if (m === "signup" || m === "login") setMode(m);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = getUsers();

    if (mode === "signup") {
      if (!name.trim() || !email.trim() || !password.trim()) {
        toast({ title: "All fields required", variant: "destructive" });
        return;
      }
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        toast({ title: "Email already registered", variant: "destructive" });
        return;
      }
      const user: User = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        skills: [],
        interests: [],
        location: "",
        trustScore: 50,
        contributions: 0,
        createdAt: new Date().toISOString(),
        onboarded: false,
      };
      saveUsers([...users, user]);
      setCurrentUser(user);
      toast({ title: "Welcome to Helplytics!", description: "Let's set up your profile." });
      navigate("/onboarding");
    } else {
      const found = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
      );
      if (!found) {
        toast({ title: "Invalid credentials", variant: "destructive" });
        return;
      }
      setCurrentUser(found);
      toast({ title: `Welcome back, ${found.name.split(" ")[0]}!` });
      navigate(found.onboarded ? "/dashboard" : "/onboarding");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">
            Helplytics<span className="text-accent">.</span>AI
          </span>
        </Link>

        <div className="rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-8 shadow-elegant animate-scale-in">
          <h1 className="font-display text-2xl font-bold mb-1">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            {mode === "login" ? "Log in to continue helping." : "Join the community in seconds."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ali Khan" />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {mode === "signup" && (
              <div className="space-y-2">
                <Label>I want to</Label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { v: "need-help", l: "Need help" },
                    { v: "can-help", l: "Can help" },
                    { v: "both", l: "Both" },
                  ] as const).map((opt) => (
                    <button
                      key={opt.v}
                      type="button"
                      onClick={() => setRole(opt.v)}
                      className={`px-3 py-2 rounded-md border text-xs font-medium transition-smooth ${
                        role === opt.v
                          ? "border-primary bg-primary/15 text-primary-glow"
                          : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button type="submit" variant="hero" className="w-full" size="lg">
              {mode === "login" ? "Log in" : "Create account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="text-primary-glow hover:underline font-medium"
            >
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
