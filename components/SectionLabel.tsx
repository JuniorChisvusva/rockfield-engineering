import { Sparkles } from "lucide-react";

export default function SectionLabel({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-600/10 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-blue-400 shadow-[0_0_18px_rgba(37,99,235,0.08)] backdrop-blur-sm">
      <Sparkles size={12} className="shrink-0" />
      <span>{text}</span>
    </div>
  );
}
