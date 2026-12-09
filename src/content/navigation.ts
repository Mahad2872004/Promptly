import {
  BookOpen,
  Building2,
  Code2,
  Compass,
  FileText,
  LayoutDashboard,
  Mail,
  Network,
  Rocket,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { products } from "../data/products";
import { caseStudies } from "./caseStudies";

/** Single source for the header, mobile menu, footer and ⌘K palette. */

export interface NavLink {
  label: string;
  path: string;
  description?: string;
  icon?: LucideIcon;
}

export const services: NavLink[] = [
  {
    label: "Software development",
    path: "/services/software-development",
    description: "Web applications, APIs, and maintainable business systems.",
    icon: Code2,
  },
  {
    label: "AI & automation",
    path: "/services/ai-solutions",
    description: "Connect your tools and put intelligence where it helps.",
    icon: Workflow,
  },
  {
    label: "Digital transformation",
    path: "/services/digital-transformation",
    description: "Modernize manual processes and connect business tools.",
    icon: Network,
  },
  {
    label: "Startup support",
    path: "/services/startup-support",
    description: "Product discovery, MVPs, and technical direction.",
    icon: Rocket,
  },
];

export const productLinks = products.map((p) => ({
  id: p.id,
  label: p.name,
  path: p.path,
  description: p.description,
  category: p.category,
  /** Small variant — the mega-menu shows it at ~320px. */
  image: p.preview.src.replace(".webp", "-640.webp"),
  /** Products with a public live demo get the orange badge. */
  live: !!p.embeddableDemo,
}));

export const resources: NavLink[] = [
  {
    label: "Project Blueprint",
    path: "/blueprint",
    description: "Describe your idea, get a preliminary technical plan.",
    icon: Sparkles,
  },
  {
    label: "Client Portal demo",
    path: "/portal-demo",
    description: "See how we share progress, tasks, and invoices.",
    icon: LayoutDashboard,
  },
  {
    label: "How we work",
    path: "/process",
    description: "Discover, architect, build, launch, improve.",
    icon: Compass,
  },
  {
    label: "FAQ",
    path: "/faq",
    description: "Pricing, timelines, and working together.",
    icon: BookOpen,
  },
];

export const company: NavLink[] = [
  { label: "About", path: "/about", icon: Building2 },
  { label: "Industries", path: "/industries", icon: Network },
  // Case studies appear only once real ones exist (content/caseStudies.ts).
  ...(caseStudies.length ? [{ label: "Work", path: "/work", icon: FileText }] : []),
  { label: "Contact", path: "/contact", icon: Mail },
];

export const legal: NavLink[] = [
  { label: "Privacy", path: "/privacy" },
  { label: "Terms", path: "/terms" },
];

export const CONTACT_EMAIL = "promptlypk@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/promptlypk/";
export const BOOKING_URL = "https://calendly.com/promptlypk/30min";
export const LOCATION = "Lahore, Pakistan";

/**
 * WhatsApp number in international format, digits only — e.g. "923001234567"
 * for +92 300 1234567. While empty, every WhatsApp link and button is hidden.
 */
export const WHATSAPP_NUMBER: string = "";

/** Click-to-chat link with a prefilled first message, or "" when no number is set. */
export function whatsappUrl(text = "Hi Promptly, I'd like to talk about a project.") {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : "";
}

/** The number for display: "+92 300 1234567" for Pakistani numbers, "+<digits>" otherwise. */
export function whatsappDisplay() {
  const n = WHATSAPP_NUMBER;
  if (!n) return "";
  return n.startsWith("92") && n.length === 12 ? `+92 ${n.slice(2, 5)} ${n.slice(5)}` : `+${n}`;
}
