"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export function AmbientBackground() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const orbX = useTransform(pointerX, [-0.5, 0.5], [-26, 26]);
  const orbY = useTransform(pointerY, [-0.5, 0.5], [-16, 16]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      pointerX.set(x);
      pointerY.set(y);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [pointerX, pointerY]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(180,141,74,0.2),transparent_38%),radial-gradient(circle_at_80%_26%,rgba(107,123,153,0.22),transparent_36%),radial-gradient(circle_at_48%_88%,rgba(211,174,103,0.12),transparent_34%)]"
        animate={{ rotate: [0, 4, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-[110px]"
        style={{ x: orbX, y: orbY }}
        animate={{ opacity: [0.3, 0.52, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-slate-300/16 blur-[120px]"
        style={{
          x: useTransform(orbX, (value) => -value * 0.8),
          y: useTransform(orbY, (value) => -value * 0.8),
        }}
        animate={{ opacity: [0.24, 0.42, 0.24] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
