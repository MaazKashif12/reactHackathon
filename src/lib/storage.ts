// LocalStorage wrapper for Helplytics AI
import type { User, HelpRequest } from "@/types";

const KEYS = {
  users: "helplytics_users",
  current: "helplytics_currentUser",
  requests: "helplytics_requests",
} as const;

// ---- Users ----
export function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.users) || "[]");
  } catch {
    return [];
  }
}

export function saveUsers(users: User[]) {
  localStorage.setItem(KEYS.users, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(KEYS.current);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null) {
  if (user) localStorage.setItem(KEYS.current, JSON.stringify(user));
  else localStorage.removeItem(KEYS.current);
}

export function updateUser(updated: User) {
  const users = getUsers().map((u) => (u.id === updated.id ? updated : u));
  saveUsers(users);
  const current = getCurrentUser();
  if (current?.id === updated.id) setCurrentUser(updated);
}

// ---- Requests ----
export function getRequests(): HelpRequest[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.requests) || "[]");
  } catch {
    return [];
  }
}

export function saveRequests(reqs: HelpRequest[]) {
  localStorage.setItem(KEYS.requests, JSON.stringify(reqs));
}

export function addRequest(req: HelpRequest) {
  const all = getRequests();
  all.unshift(req);
  saveRequests(all);
}

export function updateRequest(updated: HelpRequest) {
  const all = getRequests().map((r) => (r.id === updated.id ? updated : r));
  saveRequests(all);
}

// ---- Seed demo data so app feels alive on first visit ----
export function seedDemoData() {
  if (getRequests().length > 0) return;
  const now = Date.now();
  const demo: HelpRequest[] = [
    {
      id: "demo-1",
      title: "Need help debugging React useEffect infinite loop",
      description:
        "My component re-renders endlessly. I'm using useEffect with a state setter inside but no dependency array. Can someone explain the right pattern?",
      category: "Programming",
      tags: ["react", "hooks", "javascript"],
      urgency: "high",
      status: "open",
      authorId: "seed-user",
      authorName: "Ayesha K.",
      helpers: [],
      createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
    },
    {
      id: "demo-2",
      title: "Looking for feedback on my portfolio design",
      description:
        "I just finished my portfolio in Figma. Need design feedback on color, spacing and typography choices before I ship it.",
      category: "Design",
      tags: ["figma", "ui", "portfolio"],
      urgency: "medium",
      status: "open",
      authorId: "seed-user-2",
      authorName: "Bilal R.",
      helpers: [],
      createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: "demo-3",
      title: "How do I prepare for my first frontend interview?",
      description:
        "I have a junior frontend interview next week. What topics should I focus on and any tips for live coding rounds?",
      category: "Career",
      tags: ["interview", "frontend", "career"],
      urgency: "high",
      status: "in-progress",
      authorId: "seed-user-3",
      authorName: "Sana M.",
      helpers: ["seed-user"],
      createdAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
    },
    {
      id: "demo-4",
      title: "Stuck on calculus integration by parts",
      description:
        "I keep getting confused with the formula and which function to pick as u and dv. Need a clear explanation.",
      category: "Math",
      tags: ["calculus", "integration"],
      urgency: "low",
      status: "solved",
      authorId: "seed-user-4",
      authorName: "Hamza T.",
      helpers: ["seed-user-2"],
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
    },
  ];
  saveRequests(demo);
}
