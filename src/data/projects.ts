import type { Pillar } from "@/data/work";

/*
  Single source of project facts. Every proof in the work index is derived
  from this array — nothing else in the tree hardcodes a project name,
  URL, or status. The invariant `href present iff status === "live"` is asserted
  in projects.test.ts so a linkable in-progress entry cannot ship.
*/

export type ProjectStatus = "live" | "recording" | "in-progress" | "past";

export type Project = {
  slug: string;
  name: string;
  pillar: Pillar;
  status: ProjectStatus;
  summary: string;
  detail: string;
  href?: string;
};

export const projects: Project[] = [
  // Design
  {
    slug: "forpono",
    name: "Forpono",
    pillar: "Design",
    status: "live",
    summary: "A website builder for Hawaiʻi small businesses.",
    detail: "Multi-tenant and white-label. One platform, many sites.",
    href: "https://forpono.com",
  },
  {
    slug: "bikini-n-beanz",
    name: "Bikini N Beanz",
    pillar: "Design",
    status: "live",
    summary: "A live client site on Forpono.",
    detail: "Designed, built, and launched on the platform.",
    href: "https://bikininbeanz.forpono.com",
  },
  {
    slug: "chef-chai",
    name: "Chef Chai",
    pillar: "Design",
    status: "in-progress",
    summary: "A restaurant site on Forpono.",
    detail: "Pre-launch build.",
  },
  {
    slug: "el3vate",
    name: "EL3vate",
    pillar: "Design",
    status: "live",
    summary: "A resource site for a UH Mānoa faculty program.",
    detail: "Content in, static site out, every build gated.",
    href: "https://el3vate.forpono.com",
  },
  {
    slug: "kailani",
    name: "Kailani",
    pillar: "Design",
    status: "live",
    summary: "A fashion marketplace.",
    detail: "Interactive storefront demo. No real orders.",
    href: "https://kailani.forpono.com",
  },
  {
    slug: "vows-with-tony",
    name: "Vows with Tony",
    pillar: "Design",
    status: "live",
    summary: "A site for a wedding officiant and planner in Reno and Lake Tahoe.",
    detail: "Packages, reviews, a gallery and a booking inquiry form.",
    href: "https://vowswithtony.forpono.com",
  },

  // Development
  {
    slug: "bead-explorer",
    name: "Hawaiʻi BEAD Explorer",
    pillar: "Development",
    status: "live",
    summary: "Questions answered from Hawaiʻi's public broadband documents.",
    detail: "Every answer carries its verbatim source.",
    href: "https://bead.forpono.com",
  },
  {
    slug: "website-evaluator",
    name: "Website Evaluator",
    pillar: "Development",
    status: "live",
    summary: "A website evaluation, start to finish, on a sample bakery.",
    detail: "The run, the before and after, the action plan and where the time goes.",
    href: "https://evaluator.forpono.com",
  },
  {
    slug: "risk-analytics",
    name: "Risk Analytics",
    pillar: "Development",
    status: "past",
    summary: "Analytics for public safety risk data.",
    detail: "Risk signals in one place, without extra data work.",
  },
  {
    slug: "air-hub",
    name: "AIR Hub",
    pillar: "Development",
    status: "in-progress",
    summary: "The hub for a student builder bootcamp.",
    detail: "Being rebuilt. Cohorts, a live session queue, tutorials, a project registry.",
  },
  {
    slug: "desktop-pet",
    name: "Desktop Pet",
    pillar: "Development",
    status: "recording",
    summary: "A desktop companion app.",
    detail: "Cross-platform. Tauri, React, SQLite.",
  },

  // Optimization
  {
    slug: "workflow-intel",
    name: "Workflow Intel",
    pillar: "Optimization",
    status: "live",
    summary: "A pipeline that reads the field, scores what matters, and writes the weekly brief.",
    detail: "Eleven sources, weekly triage, one strategy doc. Runs unattended every Sunday.",
    href: "https://intel.forpono.com",
  },
  {
    slug: "flyer-bot",
    name: "Flyer Bot",
    pillar: "Optimization",
    status: "in-progress",
    summary: "One input. Flyer, post, email.",
    detail: "Flyer, social post, and email from the same source.",
  },
  {
    slug: "pace-bot",
    name: "PACE Bot",
    pillar: "Optimization",
    status: "past",
    summary: "A voice guide for questions and answers.",
    detail: "Built for a university program. No longer running.",
  },
];
