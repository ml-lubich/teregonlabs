import type { Metadata } from "next";
import { BriobotPage } from "@/components/pages/briobot-page";

const title = "Support Automation | Teregon Labs";
const description = "Prior team experience: a Salesforce support workflow using retrieval, deterministic write checks, dry-run paths, and human review.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support-automation" },
  openGraph: { type: "article", url: "/support-automation", title, description, images: ["/assets/mesh/support-automation.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/mesh/support-automation.webp"] },
};

export default function Page() {
  return <BriobotPage />;
}
