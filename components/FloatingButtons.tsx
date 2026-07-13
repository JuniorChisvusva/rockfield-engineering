"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin, Plus } from "lucide-react";
import { siteConfig, telHref, mailtoHref, mapsHref } from "@/lib/config";

const actions = [
  { icon: MessageCircle, label: "WhatsApp", href: siteConfig.social.whatsapp },
  { icon: Phone, label: "Phone", href: telHref(siteConfig.phones[0]) },
  { icon: Mail, label: "Email", href: mailtoHref },
  { icon: MapPin, label: "Map", href: mapsHref },
];

export default function FloatingButtons() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open &&
          actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                transition={{ delay: index * 0.06, duration: 0.2 }}
                className="flex items-center gap-3 rounded-full border border-white/8 bg-[#030712]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-xl"
              >
                <Icon size={18} className="text-blue-400" />
                <span className="text-xs font-medium">{action.label}</span>
              </motion.a>
            );
          })}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label="Toggle quick actions"
        onClick={() => setOpen((value) => !value)}
        whileTap={{ scale: 0.95 }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/90 text-white shadow-[0_0_25px_rgba(37,99,235,0.3)] transition-all duration-200 hover:shadow-[0_0_35px_rgba(37,99,235,0.4)]"
      >
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus size={20} />
        </motion.span>
      </motion.button>
    </div>
  );
}
