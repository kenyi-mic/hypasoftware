// types/innovations.ts
import { IconType } from "react-icons";

export interface Innovation {
  id: string;
  title: string;
  excerpt: string;
  description: string;
  category: string;
  status: "research" | "development" | "beta" | "launched";
  technologies: string[];
  team: string[];
  timeline: {
    start: string;
    estimatedCompletion?: string;
  };
  impact: {
    schools: number;
    students: number;
    efficiency: string;
  };
  image: string;
  slug: string;
  featured: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export interface InnovationCategory {
  id: string;
  name: string;
  description: string;
  icon: IconType;
  count: number;
  color: string;
}
