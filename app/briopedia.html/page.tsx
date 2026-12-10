import type { Metadata } from "next";
import { BriopediaPage } from "@/components/pages/briopedia-page";

const title = "Connected Support Knowledge | Teregon Labs";
const description = "Prior team product experience: a git-backed support wiki, FAISS retrieval, and local or cloud LLM chat. Not a Teregon client engagement.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/briopedia.html" },
  openGraph: {
    type: "article",
    url: "/briopedia.html",
    title,
    description,
    images: [{ url: "/assets/mesh/briopedia.webp", alt: "Illustrative support knowledge artwork" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/mesh/briopedia.webp"] },
};

export default function Page() {
  return <BriopediaPage />;
}
