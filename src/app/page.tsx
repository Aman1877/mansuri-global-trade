"use client";

import { motion } from "framer-motion";
import { Building2, Globe2, MapPin, Sparkles } from "lucide-react";
import { AmbientBackground } from "@/components/effects/ambient-background";
import { LaunchPill } from "@/components/ui/launch-pill";

export default function Page() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06080f] px-5 py-14 text-zinc-100 sm:px-10">
      <AmbientBackground />

      <motion.section
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-6xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-100/25 bg-amber-100/10 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-amber-100 sm:text-xs">
          <Globe2 className="h-3.5 w-3.5" />
          Global Import & Export
        </div>

        <p className="mt-8 font-body text-sm uppercase tracking-[0.34em] text-zinc-300/85">
          Mansuri Global Trade
        </p>

        <h1 className="mt-5 max-w-5xl font-display text-4xl leading-[1.05] text-transparent bg-gradient-to-r from-zinc-50 via-amber-100 to-[#f0c980] bg-clip-text sm:text-6xl lg:text-7xl">
          Global Trade Platform
          <span className="block mt-1 text-[#f0c980]">Launching Soon</span>
        </h1>

        <div className="mt-6 h-px w-full max-w-2xl bg-gradient-to-r from-amber-200/75 via-amber-100/25 to-transparent" />

        <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-zinc-200/88 sm:text-xl">
          Connecting businesses beyond borders with reliable international trade solutions.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.75 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <LaunchPill />
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-100/15 bg-zinc-100/5 px-4 py-2 text-sm text-zinc-100/92">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-200" />
            </span>
            <Sparkles className="h-4 w-4 text-amber-200" />
            Big Reveal Coming Soon
          </div>
        </motion.div>

        <footer className="mt-14 flex flex-col gap-3 border-t border-zinc-100/10 pt-6 text-sm text-zinc-300/90 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-amber-200/95" />
            mansuriglobaltrade.com
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-200/95" />
            Ahmedabad, Gujarat, India
          </div>
        </footer>
      </motion.section>
    </main>
  );
}
