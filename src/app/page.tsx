import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: {
    absolute: "Fitran Hasby | Video Editor & AI Filmmaker",
  },
  description:
    "Portfolio of Fitran Hasby, a video editor and AI filmmaker crafting cinematic brand spots, AI short films, and direct-response video ads.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Fitran Hasby | Video Editor & AI Filmmaker",
    description:
      "Cinematic brand spots, AI short films, and direct-response video ads cut for attention and action.",
    url: "/",
    siteName: "Fitran Hasby Portfolio",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fitran Hasby — Video Editor & AI Filmmaker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitran Hasby | Video Editor & AI Filmmaker",
    description:
      "Cinematic brand spots, AI short films, and direct-response video ads cut for attention and action.",
    images: ["/og-image.png"],
  },
};

export default function Home() {
  return <HomeView />;
}
