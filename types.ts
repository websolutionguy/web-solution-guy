export interface Project {
  id: number;
  title: string;
  description: string;
  category: "Full Stack" | "Frontend" | "CMS";
  image: string;
  tags: string[];
  link: string;
}

export interface TechItem {
  name: string;
  icon: string;
  color: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
