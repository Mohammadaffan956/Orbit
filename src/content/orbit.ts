import type { Content } from "./types";

export const content: Content = {
  brand: "orbit",
  vars: {
    "--night": "#01030a", "--sky": "#6ea8f2", "--blue": "#4aa3ff", "--blue-deep": "#0b63f0", "--blue-pale": "#a9d2ff",
    "--glow-core": "rgba(214, 236, 255, 0.95)", "--glow-edge": "rgba(96, 156, 255, 0.45)",
  },
  nav: { links: ["Platform", "Imagery", "Industries", "Coverage", "Journal"], cta: "Book a briefing" },
  hero: {
    line1: ["Watch ", "Change"], line2: "As It Happens",
    lead: ["Most of what shapes a market is visible from above first.", "Orbit reads daily satellite imagery and tells you what moved, where, and whether it matters to you."],
    demo: "Watch Demo", discover: "Discover more",
  },
  lens: { title: "What you can monitor", item: "Ports and shipping", scoreLabel: "Coverage Score",
    metrics: [{ label: "Land", value: "+12%" }, { label: "Water", value: "+9%" }, { label: "Urban", value: "+18%" }] },
  clarity: {
    line1: ["From ", "Pixels"], line2: "to Decisions",
    text: "Orbit turns raw imagery, vessel tracks, crop cycles and construction activity into one understandable picture. Instead of sending you more maps, it flags the handful of changes worth acting on.",
    stats: [
      { value: "73%", text: "of supply disruptions are flagged days before they show up in anyone’s reports." },
      { value: "3.4×", text: "faster site assessments, with weeks of field visits replaced by one overview." },
      { value: "91%", text: "of the Earth’s surface revisited every day, in a view your whole team can follow." },
    ],
  },
  art: {},
};
