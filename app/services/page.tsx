import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore the industrial engineering services offered by Rockfield Engineering across Zimbabwe.",
};

export default function ServicesPage() {
  return <Services />;
}
