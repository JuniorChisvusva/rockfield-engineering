import type { Metadata } from "next";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read what Rockfield Engineering's clients say about their industrial equipment and service experience.",
};

export default function TestimonialsPage() {
  return <Testimonials />;
}
