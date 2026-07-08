import type { Metadata } from "next";
import Industries from "@/components/Industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "See the industries Rockfield Engineering supports with industrial equipment and engineering solutions.",
};

export default function IndustriesPage() {
  return <Industries />;
}
