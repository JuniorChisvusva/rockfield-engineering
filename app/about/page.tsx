import type { Metadata } from "next";
import About from "@/components/About";
import { getTeamImages } from "@/lib/product-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rockfield Engineering's mission, vision and the team behind Zimbabwe's trusted industrial equipment supplier.",
};

export default function AboutPage() {
  const teamImages = getTeamImages();
  return <About teamImages={teamImages} />;
}
