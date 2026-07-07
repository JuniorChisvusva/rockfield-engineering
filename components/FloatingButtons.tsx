"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin, Plus } from "lucide-react";

const actions = [
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/263785989225" },
  { icon: Phone, label: "Phone", href: "tel:+263785989225" },
  { icon: Mail, label: "Email", href: "mailto:sales@rockfield.co.zw" },
  { icon: MapPin, label: "Map", href: "https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe" },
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
                className="flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/90 p-3 text-white shadow-2xl backdrop-blur"
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{action.label}</span>
              </motion.a>
            );
          })}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label="Toggle quick actions"
        onClick={() => setOpen((value) => !value)}
        whileTap={{ scale: 0.95 }}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/40 bg-blue-600/90 text-white shadow-[0_0_25px_rgba(37,99,235,0.3)]"
      >
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus size={20} />
        </motion.span>
      </motion.button>
    </div>
  );
}
