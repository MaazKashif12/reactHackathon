// Helplytics AI — keyword-based "AI" features (no external API)
// Works fully offline with localStorage.

import type { RequestCategory, Urgency } from "@/types";

const CATEGORY_KEYWORDS: Record<RequestCategory, string[]> = {
  Programming: [
    "code", "react", "javascript", "js", "python", "bug", "error", "api",
    "frontend", "backend", "function", "component", "html", "css", "node",
    "typescript", "debug", "loop", "array", "git", "database", "sql",
  ],
  Design: ["design", "figma", "ui", "ux", "color", "layout", "logo", "typography", "portfolio", "wireframe"],
  Math: ["math", "calculus", "algebra", "equation", "integration", "derivative", "geometry", "statistics"],
  Career: ["interview", "resume", "cv", "job", "career", "internship", "hiring", "linkedin", "salary"],
  Writing: ["essay", "writing", "blog", "article", "grammar", "content", "copywriting"],
  Languages: ["english", "urdu", "spanish", "french", "language", "speaking", "translation"],
  Business: ["startup", "business", "marketing", "sales", "pitch", "product", "customer"],
  Other: [],
};

const TAG_POOL = [
  "react", "javascript", "typescript", "css", "html", "node", "api", "hooks",
  "figma", "ui", "ux", "design", "portfolio", "color",
  "calculus", "algebra", "math",
  "interview", "career", "resume", "frontend", "backend",
  "writing", "grammar", "english",
  "startup", "marketing", "business",
];

const HIGH_URGENCY = ["urgent", "asap", "tomorrow", "today", "deadline", "tonight", "immediately", "stuck", "exam", "interview next"];
const MED_URGENCY = ["soon", "this week", "help", "need", "struggling"];

export function detectCategory(title: string, description: string): RequestCategory {
  const text = `${title} ${description}`.toLowerCase();
  let bestCat: RequestCategory = "Other";
  let bestScore = 0;
  (Object.keys(CATEGORY_KEYWORDS) as RequestCategory[]).forEach((cat) => {
    const score = CATEGORY_KEYWORDS[cat].reduce(
      (acc, kw) => acc + (text.includes(kw) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  });
  return bestCat;
}

export function suggestTags(title: string, description: string, max = 5): string[] {
  const text = `${title} ${description}`.toLowerCase();
  const found = TAG_POOL.filter((t) => text.includes(t));
  return Array.from(new Set(found)).slice(0, max);
}

export function detectUrgency(title: string, description: string): Urgency {
  const text = `${title} ${description}`.toLowerCase();
  if (HIGH_URGENCY.some((w) => text.includes(w))) return "high";
  if (MED_URGENCY.some((w) => text.includes(w))) return "medium";
  return "low";
}

export function summarize(description: string, maxLen = 160): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return cut.slice(0, lastSpace > 100 ? lastSpace : maxLen) + "…";
}

export function rewriteSuggestion(text: string): string {
  if (!text.trim()) return "";
  const trimmed = text.trim();
  const capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  const ending = /[.!?]$/.test(capitalized) ? "" : ".";
  return `${capitalized}${ending} Could anyone with relevant experience guide me on this? I'd really appreciate a clear, step-by-step explanation.`;
}

// Suggest skills user can help with based on interests
const SKILL_SUGGESTIONS: Record<string, string[]> = {
  programming: ["JavaScript", "React", "Debugging", "Code Review"],
  design: ["UI Design", "Figma", "Color Theory", "Typography"],
  math: ["Algebra", "Calculus", "Problem Solving"],
  writing: ["Essay Review", "Grammar", "Storytelling"],
  business: ["Pitch Decks", "Marketing", "Customer Research"],
  career: ["Resume Review", "Mock Interviews", "Career Advice"],
};

export function suggestSkills(interests: string[]): string[] {
  const out = new Set<string>();
  interests.forEach((i) => {
    const key = i.toLowerCase();
    Object.keys(SKILL_SUGGESTIONS).forEach((k) => {
      if (key.includes(k)) SKILL_SUGGESTIONS[k].forEach((s) => out.add(s));
    });
  });
  return Array.from(out).slice(0, 6);
}

export function suggestNeeds(skills: string[]): string[] {
  // Suggest topics user might want help in (opposite domains)
  const allDomains = ["Public Speaking", "Career Growth", "Time Management", "Networking", "Writing", "Design Basics"];
  return allDomains.filter(() => true).slice(0, 4);
}
