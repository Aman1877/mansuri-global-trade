"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function LaunchPill() {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-amber-100/35 bg-gradient-to-r from-[#91652f]/45 via-[#c99a4d]/45 to-[#7c582b]/45 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-amber-50 shadow-[0_0_45px_-16px_rgba(240,201,128,0.9)] backdrop-blur-xl transition-all duration-300"
    >
      <span className="absolute inset-0 -z-10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle,rgba(255,224,150,0.62)_0%,rgba(255,224,150,0)_68%)]" />
      <Sparkles className="h-4 w-4 text-amber-100" />
      Launching Soon
    </motion.button>
  );
}
