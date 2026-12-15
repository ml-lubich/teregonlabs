import type { Metadata } from "next";
import { BrioBotDeck } from "@/components/pages/case-study-decks";

const title = "Support Automation Presentation | Teregon Labs";
const description = "A presentation on prior team support triage work, evidence retrieval, deterministic checks, and review boundaries.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support-automation-deck" },
  openGraph: { type: "article", url: "/support-automation-deck", title, description, images: ["/assets/mesh/support-automation.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/mesh/support-automation.webp"] },
};

export default function Page() {
  return <BrioBotDeck />;
}
