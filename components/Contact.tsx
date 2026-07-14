"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone, Send, UploadCloud } from "lucide-react";
import SectionLabel from "./SectionLabel";
import Card from "./ui/Card";

type QuoteFormValues = {
  companyName: string;
  fullName: string;
  email: string;
  phone: string;
  productNeeded: string;
  quantity: string;
  description: string;
};

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>();

  const {
    register: registerContact,
    handleSubmit: handleContactSubmit,
    reset: resetContact,
    formState: { errors: contactErrors },
  } = useForm<ContactFormValues>();

  const onQuoteSubmit = () => {
    setQuoteSubmitted(true);
    reset();
    setTimeout(() => setQuoteSubmitted(false), 2200);
  };

  const onContactSubmit = () => {
    setContactSubmitted(true);
    resetContact();
    setTimeout(() => setContactSubmitted(false), 2200);
  };

  useEffect(() => {
    if (quoteSubmitted || contactSubmitted) {
      document.body.style.overflow = "";
    }
  }, [quoteSubmitted, contactSubmitted]);

  useEffect(() => {
    if (window.location.hash === "#quote") {
      const quoteElement = document.getElementById("quote");
      if (quoteElement) {
        quoteElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <SectionLabel text="Contact" />
          <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
            Let&apos;s discuss your next equipment requirement.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="h-full">
              <h3 className="text-2xl font-semibold">Visit or call us</h3>
              <div className="mt-6 space-y-5 text-sm text-slate-400">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-blue-400" size={18} />
                  <span>12 Bristol Road, Workington, Harare, Zimbabwe</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 shrink-0 text-blue-400" size={18} />
                  <span>+263 785 989 225 / +263 746 451 564 / +263 772 260 937</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 shrink-0 text-blue-400" size={18} />
                  <a href="mailto:sales@rockfield.co.zw" className="transition-colors duration-200 hover:text-white">sales@rockfield.co.zw</a>
                </div>
              </div>
              <div className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-white/6">
                <iframe
                  title="Rockfield Engineering Map"
                  src="https://www.google.com/maps?q=12%20Bristol%20Road,%20Workington,%20Harare,%20Zimbabwe&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-blue-500"
                >
                  Get Directions
                </a>
                <a
                  href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/8 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                >
                  Open in Google Maps
                </a>
              </div>
            </Card>
          </motion.div>

          <div className="grid gap-8">
             <motion.form
               id="quote"
               initial={{ opacity: 0, y: 20 }}
               animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
               transition={{ duration: 0.6, delay: 0.15 }}
               onSubmit={handleSubmit(onQuoteSubmit)}
             >
              <Card>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Request a quotation</h3>
                  {quoteSubmitted && <span className="text-xs font-medium text-emerald-400">Submitted successfully</span>}
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[
                    { name: "companyName", label: "Company Name", type: "text" },
                    { name: "fullName", label: "Full Name", type: "text" },
                    { name: "email", label: "Email", type: "email" },
                    { name: "phone", label: "Phone", type: "tel" },
                    { name: "productNeeded", label: "Product Needed", type: "text" },
                    { name: "quantity", label: "Quantity", type: "text" },
                  ].map((field) => (
                    <label key={field.name} className="text-xs font-medium text-slate-400">
                      {field.label}
                      <input
                        {...register(field.name as keyof QuoteFormValues, { required: true })}
                        type={field.type}
                        className={`mt-2 w-full rounded-[var(--radius-input)] border bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 ${
                          errors[field.name as keyof QuoteFormValues] ? "border-red-500/50" : "border-white/8 focus:border-blue-500/40 focus:bg-white/8"
                        }`}
                        placeholder={field.label}
                      />
                    </label>
                  ))}
                  <label className="md:col-span-2 text-xs font-medium text-slate-400">
                    Description
                    <textarea
                      {...register("description", { required: true })}
                      rows={4}
                      className={`mt-2 w-full rounded-[var(--radius-input)] border bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 ${
                        errors.description ? "border-red-500/50" : "border-white/8 focus:border-blue-500/40 focus:bg-white/8"
                      }`}
                      placeholder="Describe your requirements..."
                    />
                  </label>
                </div>
                <label className="mt-5 flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-input)] border border-dashed border-white/10 bg-white/5 px-4 py-3.5 text-xs font-medium text-slate-400 transition-all duration-200 hover:border-blue-500/30 hover:bg-white/8">
                  <UploadCloud size={16} /> Attach files
                  <input type="file" className="hidden" />
                </label>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(37,99,235,0.3)]"
                >
                  <Send size={14} /> Submit Request
                </button>
              </Card>
            </motion.form>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleContactSubmit(onContactSubmit)}
            >
              <Card>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Send us a message</h3>
                  {contactSubmitted && <span className="text-xs font-medium text-emerald-400">Message sent</span>}
                </div>
                <div className="mt-6 grid gap-4">
                  {[
                    { name: "name", placeholder: "Your name", type: "text" },
                    { name: "email", placeholder: "Email address", type: "email" },
                    { name: "phone", placeholder: "Phone number", type: "tel" },
                    { name: "subject", placeholder: "Subject", type: "text" },
                  ].map((field) => (
                    <input
                      key={field.name}
                      {...registerContact(field.name as keyof ContactFormValues, { required: true })}
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full rounded-[var(--radius-input)] border border-white/8 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-blue-500/40 focus:bg-white/8"
                    />
                  ))}
                  <textarea
                    {...registerContact("message", { required: true })}
                    rows={4}
                    placeholder="How can we help?"
                    className="w-full rounded-[var(--radius-input)] border border-white/8 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-blue-500/40 focus:bg-white/8"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-slate-900 transition-all duration-200 hover:bg-slate-100"
                >
                  <Send size={14} /> Send Message
                </button>
              </Card>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
