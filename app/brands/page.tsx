import type { Metadata } from "next";
import Brands from "@/components/Brands";

export const metadata: Metadata = {
  title: "Brands We Supply",
  description: "Discover the trusted brands Rockfield Engineering supplies, including SKF, FAG, NSK, Timken and more.",
};

export default function BrandsPage() {
  return <Brands />;
}
