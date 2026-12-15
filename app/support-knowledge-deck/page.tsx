import type { Metadata } from "next";
import { BriopediaDeck } from "@/components/pages/case-study-decks";

const title = "Support Knowledge Presentation | Teregon Labs";
const description = "A presentation on prior team knowledge systems: a versioned wiki, FAISS retrieval, source-grounded chat, and a replaceable model layer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support-knowledge-deck" },
  openGraph: { type: "article", url: "/support-knowledge-deck", title, description, images: ["/assets/mesh/support-knowledge.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/mesh/support-knowledge.webp"] },
};

export default function Page() {
  return <BriopediaDeck />;
}
