import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Rockfield Engineering, request a quote, or find our location in Harare, Zimbabwe.",
};

export default function ContactPage() {
  return <Contact />;
}
