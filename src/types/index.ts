// Helplytics AI — shared TypeScript types

export type UserRole = "need-help" | "can-help" | "both";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // demo only — stored in localStorage
  role: UserRole;
  skills: string[];
  interests: string[];
  location: string;
  bio?: string;
  trustScore: number;
  contributions: number;
  createdAt: string;
  onboarded: boolean;
}

export type RequestCategory =
  | "Programming"
  | "Design"
  | "Math"
  | "Career"
  | "Writing"
  | "Languages"
  | "Business"
  | "Other";

export type Urgency = "low" | "medium" | "high";

export type RequestStatus = "open" | "in-progress" | "solved";

export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  tags: string[];
  urgency: Urgency;
  status: RequestStatus;
  authorId: string;
  authorName: string;
  helpers: string[]; // user ids who offered help
  createdAt: string;
}
