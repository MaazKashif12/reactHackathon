import { Sparkles } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border/50 mt-20">
    <div className="container-page py-10 flex flex-col md:flex-row gap-6 items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-display font-semibold">
          Helplytics<span className="text-accent">.</span>AI
        </span>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Built for SMIT Grand Coding Night · April 2026 — connect, help, grow.
      </p>
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Helplytics</p>
    </div>
  </footer>
);
