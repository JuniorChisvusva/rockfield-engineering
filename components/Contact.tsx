"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, UploadCloud } from "lucide-react";
import SectionLabel from "./SectionLabel";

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

  return (
    <section id="contact" className="bg-slate-900 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionLabel text="Contact" />
          <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">Let&apos;s discuss your next equipment requirement.</h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="premium-card rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
            <h3 className="text-2xl font-semibold">Visit or call us</h3>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <p className="flex items-start gap-3"><MapPin className="mt-1 text-blue-400" size={18} /> 12 Bristol Road, Workington, Harare, Zimbabwe</p>
              <p className="flex items-start gap-3"><Phone className="mt-1 text-blue-400" size={18} /> +263 785 989 225 / +263 746 451 564 / +263 772 260 937</p>
              <p className="flex items-start gap-3"><Mail className="mt-1 text-blue-400" size={18} /> sales@rockfield.co.zw</p>
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-white/10 overflow-hidden">
              <iframe
                title="Rockfield Engineering Map"
                src="https://www.google.com/maps?q=12%20Bristol%20Road,%20Workington,%20Harare,%20Zimbabwe&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe" target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Get Directions</a>
              <a href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200">Open in Google Maps</a>
            </div>
          </div>

          <div className="grid gap-8">
            <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit(onQuoteSubmit)} className="premium-card rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Request a quotation</h3>
                {quoteSubmitted && <span className="text-sm text-emerald-400">Submitted successfully</span>}
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  Company Name
                  <input {...register("companyName", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="text-sm text-slate-300">
                  Full Name
                  <input {...register("fullName", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="text-sm text-slate-300">
                  Email
                  <input type="email" {...register("email", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="text-sm text-slate-300">
                  Phone
                  <input {...register("phone", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="text-sm text-slate-300">
                  Product Needed
                  <input {...register("productNeeded", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="text-sm text-slate-300">
                  Quantity
                  <input {...register("quantity", { required: true })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
                <label className="md:col-span-2 text-sm text-slate-300">
                  Description
                  <textarea {...register("description", { required: true })} rows={4} className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                </label>
              </div>
              <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/5 px-4 py-4 text-sm text-slate-300">
                <UploadCloud size={18} /> Attach files
                <input type="file" className="hidden" />
              </label>
              <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                <Send size={16} /> Submit Request
              </button>
            </motion.form>

            <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleContactSubmit(onContactSubmit)} className="premium-card rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Send us a message</h3>
                {contactSubmitted && <span className="text-sm text-emerald-400">Message sent</span>}
              </div>
              <div className="mt-6 grid gap-4">
                <input {...registerContact("name", { required: true })} placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                <input type="email" {...registerContact("email", { required: true })} placeholder="Email address" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                <input {...registerContact("phone", { required: true })} placeholder="Phone number" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                <input {...registerContact("subject", { required: true })} placeholder="Subject" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
                <textarea {...registerContact("message", { required: true })} rows={4} placeholder="How can we help?" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 outline-none" />
              </div>
              <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                <Send size={16} /> Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
