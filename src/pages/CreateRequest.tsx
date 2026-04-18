import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Wand2, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { toast } from "@/hooks/use-toast";
import { addRequest, getCurrentUser } from "@/lib/storage";
import { detectCategory, detectUrgency, suggestTags, rewriteSuggestion } from "@/lib/ai";
import type { HelpRequest, RequestCategory, Urgency } from "@/types";

const CATEGORIES: RequestCategory[] = [
  "Programming", "Design", "Math", "Career", "Writing", "Languages", "Business", "Other",
];
const URGENCIES: Urgency[] = ["low", "medium", "high"];

const CreateRequest = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<RequestCategory>("Other");
  const [urgency, setUrgency] = useState<Urgency>("low");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [aiApplied, setAiApplied] = useState(false);

  const aiCategory = useMemo(() => detectCategory(title, description), [title, description]);
  const aiUrgency = useMemo(() => detectUrgency(title, description), [title, description]);
  const aiTags = useMemo(() => suggestTags(title, description), [title, description]);

  const applyAi = () => {
    setCategory(aiCategory);
    setUrgency(aiUrgency);
    setTags(Array.from(new Set([...tags, ...aiTags])));
    setAiApplied(true);
    toast({ title: "AI suggestions applied", description: "Review and edit before posting." });
  };

  const applyRewrite = () => {
    if (!description.trim()) return;
    setDescription(rewriteSuggestion(description));
    toast({ title: "Description rewritten" });
  };

  const addTag = () => {
    const v = tagInput.trim().toLowerCase();
    if (!v || tags.includes(v)) return;
    setTags([...tags, v]);
    setTagInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/auth");
      return;
    }
    if (!title.trim() || !description.trim()) {
      toast({ title: "Title and description required", variant: "destructive" });
      return;
    }
    const req: HelpRequest = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      category,
      tags,
      urgency,
      status: "open",
      authorId: user.id,
      authorName: user.name,
      helpers: [],
      createdAt: new Date().toISOString(),
    };
    addRequest(req);
    toast({ title: "Request posted!", description: "Helpers can now find your request." });
    navigate(`/request/${req.id}`);
  };

  const showAi = title.length > 5 || description.length > 10;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="container-page py-8 flex-1 max-w-3xl mx-auto w-full">
        <div className="mb-6">
          <h1 className="font-display text-3xl md:text-4xl font-bold">Create a help request</h1>
          <p className="text-muted-foreground mt-1">Be specific. Our AI will help with category and tags.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-8 shadow-elegant space-y-5"
        >
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What do you need help with?"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="desc">Description</Label>
              {description.length > 10 && (
                <button
                  type="button"
                  onClick={applyRewrite}
                  className="text-xs text-accent hover:underline flex items-center gap-1"
                >
                  <Wand2 className="h-3 w-3" /> AI rewrite
                </button>
              )}
            </div>
            <Textarea
              id="desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem in detail..."
              rows={5}
            />
          </div>

          {/* AI Panel */}
          {showAi && (
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="text-sm font-semibold">AI suggestions</span>
                </div>
                <Button type="button" variant="accent" size="sm" onClick={applyAi}>
                  Apply all
                </Button>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-muted-foreground block mb-1">Category</span>
                  <Badge variant="secondary">{aiCategory}</Badge>
                </div>
                <div>
                  <span className="text-muted-foreground block mb-1">Urgency</span>
                  <Badge variant="secondary" className="capitalize">{aiUrgency}</Badge>
                </div>
                <div>
                  <span className="text-muted-foreground block mb-1">Tags</span>
                  <div className="flex flex-wrap gap-1">
                    {aiTags.length > 0 ? aiTags.map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>
                    )) : <span className="text-muted-foreground">—</span>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category */}
          <div className="space-y-2">
            <Label>Category</Label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-smooth ${
                    category === c
                      ? "bg-primary/15 text-primary-glow border-primary/40"
                      : "bg-secondary/40 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Urgency */}
          <div className="space-y-2">
            <Label>Urgency</Label>
            <div className="flex gap-1.5">
              {URGENCIES.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUrgency(u)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border capitalize transition-smooth ${
                    urgency === u
                      ? "bg-primary/15 text-primary-glow border-primary/40"
                      : "bg-secondary/40 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>Tags</Label>
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                placeholder="Add a tag and press Enter"
              />
              <Button type="button" variant="secondary" onClick={addTag}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[2rem]">
              {tags.map((t) => (
                <Badge key={t} variant="secondary" className="gap-1">
                  {t}
                  <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full">
            Post request
          </Button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default CreateRequest;
