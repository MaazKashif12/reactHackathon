import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { getCurrentUser, updateUser } from "@/lib/storage";
import { suggestSkills } from "@/lib/ai";

const Onboarding = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [name, setName] = useState(user?.name || "");
  const [location, setLocation] = useState(user?.location || "");
  const [interestInput, setInterestInput] = useState("");
  const [interests, setInterests] = useState<string[]>(user?.interests || []);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState<string[]>(user?.skills || []);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const aiSuggestions = suggestSkills(interests);

  const addItem = (val: string, list: string[], setter: (v: string[]) => void, clear: () => void) => {
    const v = val.trim();
    if (!v || list.includes(v)) return;
    setter([...list, v]);
    clear();
  };

  const removeItem = (val: string, list: string[], setter: (v: string[]) => void) =>
    setter(list.filter((x) => x !== val));

  const handleFinish = () => {
    if (!name.trim()) {
      toast({ title: "Please enter your name", variant: "destructive" });
      return;
    }
    updateUser({
      ...user,
      name: name.trim(),
      location: location.trim(),
      skills,
      interests,
      onboarded: true,
    });
    toast({ title: "Profile ready!", description: "Welcome to your dashboard." });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow mb-4">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-2">Tell us about yourself</h1>
          <p className="text-muted-foreground">A few quick details so we can match you with the right people.</p>
        </div>

        <div className="rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-8 shadow-elegant space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Full name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Location</Label>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Karachi, PK" />
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <Label>Your interests</Label>
            <div className="flex gap-2">
              <Input
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  (e.preventDefault(), addItem(interestInput, interests, setInterests, () => setInterestInput("")))
                }
                placeholder="e.g. programming, design, math"
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => addItem(interestInput, interests, setInterests, () => setInterestInput(""))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[2rem]">
              {interests.map((i) => (
                <Badge key={i} variant="secondary" className="gap-1">
                  {i}
                  <button onClick={() => removeItem(i, interests, setInterests)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label>Skills you can help with</Label>
            <div className="flex gap-2">
              <Input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  (e.preventDefault(), addItem(skillInput, skills, setSkills, () => setSkillInput("")))
                }
                placeholder="e.g. React, Figma, Algebra"
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() => addItem(skillInput, skills, setSkills, () => setSkillInput(""))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[2rem]">
              {skills.map((s) => (
                <Badge key={s} className="gap-1 bg-primary/15 text-primary-glow border-primary/30 border">
                  {s}
                  <button onClick={() => removeItem(s, skills, setSkills)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>

            {aiSuggestions.length > 0 && (
              <div className="rounded-lg border border-accent/30 bg-accent/5 p-3 mt-2">
                <p className="text-xs text-accent font-medium flex items-center gap-1.5 mb-2">
                  <Sparkles className="h-3 w-3" /> AI suggestions based on your interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => addItem(s, skills, setSkills, () => {})}
                      disabled={skills.includes(s)}
                      className="px-2.5 py-1 rounded-md border border-border bg-secondary/60 text-xs hover:border-accent/50 hover:bg-accent/10 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Button onClick={handleFinish} variant="hero" size="lg" className="w-full">
            Complete setup
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
