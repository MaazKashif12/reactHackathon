import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RequestCard } from "@/components/RequestCard";
import { getRequests, seedDemoData } from "@/lib/storage";
import type { HelpRequest, RequestCategory, Urgency } from "@/types";

const CATEGORIES: (RequestCategory | "All")[] = [
  "All", "Programming", "Design", "Math", "Career", "Writing", "Languages", "Business", "Other",
];
const URGENCIES: (Urgency | "all")[] = ["all", "high", "medium", "low"];
const STATUSES = ["all", "open", "in-progress", "solved"] as const;

const Explore = () => {
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [urgency, setUrgency] = useState<(typeof URGENCIES)[number]>("all");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");

  useEffect(() => {
    seedDemoData();
    setRequests(getRequests());
  }, []);

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (urgency !== "all" && r.urgency !== urgency) return false;
      if (status !== "all" && r.status !== status) return false;
      if (search) {
        const q = search.toLowerCase();
        const hit =
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [requests, search, category, urgency, status]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="container-page py-8 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">Explore requests</h1>
            <p className="text-muted-foreground mt-1">Browse and filter what the community needs help with.</p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/create">
              <Plus className="h-4 w-4" /> New request
            </Link>
          </Button>
        </div>

        {/* Search + filters */}
        <div className="rounded-xl border border-border/60 bg-gradient-card p-4 mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, description, or tag..."
              className="pl-9"
            />
          </div>

          <div className="space-y-3">
            <FilterRow label="Category" options={CATEGORIES} value={category} onChange={(v) => setCategory(v as any)} />
            <FilterRow label="Urgency" options={URGENCIES} value={urgency} onChange={(v) => setUrgency(v as any)} />
            <FilterRow label="Status" options={STATUSES as unknown as string[]} value={status} onChange={(v) => setStatus(v as any)} />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Filter className="h-3.5 w-3.5" />
          {filtered.length} {filtered.length === 1 ? "request" : "requests"} found
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-border/60 bg-gradient-card p-10 text-center">
            <p className="text-muted-foreground">No requests match your filters.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((r) => (
              <RequestCard key={r.id} req={r} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

const FilterRow = ({
  label, options, value, onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) => (
  <div className="flex items-center gap-2 flex-wrap">
    <span className="text-xs font-medium text-muted-foreground w-20 shrink-0">{label}</span>
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-smooth border ${
            value === o
              ? "bg-primary/15 text-primary-glow border-primary/40"
              : "bg-secondary/40 text-muted-foreground border-border hover:text-foreground"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  </div>
);

export default Explore;
