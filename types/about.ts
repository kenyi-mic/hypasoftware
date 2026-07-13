// types/about.ts
import { LucideIcon } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
  expertise: string[];
}

export interface Value {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Milestone {
  year: string;
  event: string;
  description: string;
}
