import type { Metadata } from "next";
import { BriopediaPage } from "@/components/pages/briopedia-page";

const title = "Support Knowledge | Teregon Labs";
const description = "Prior team experience: a maintained support wiki, FAISS retrieval, and source-grounded chat with a replaceable model layer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support-knowledge" },
  openGraph: { type: "article", url: "/support-knowledge", title, description, images: ["/assets/mesh/support-knowledge.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/mesh/support-knowledge.webp"] },
};

export default function Page() {
  return <BriopediaPage />;
}
