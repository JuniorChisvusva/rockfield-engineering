"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}: SearchInputProps) {
  return (
    <label
      className={`flex items-center gap-3 rounded-full border border-white/8 bg-white/5 px-5 py-3 text-sm text-slate-300 transition-all duration-200 focus-within:border-blue-500/40 focus-within:bg-white/8 ${className}`}
    >
      <Search size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none placeholder:text-slate-500"
        aria-label={placeholder}
      />
    </label>
  );
}
