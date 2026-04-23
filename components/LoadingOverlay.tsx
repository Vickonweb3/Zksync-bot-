'use client';

import { motion } from 'framer-motion';

export default function LoadingOverlay() {
  return (
    <div className="absolute inset-0 z-50 grid place-items-center bg-[#06080f]">
      <motion.div
        className="h-24 w-24 rounded-2xl border border-neonBlue/50 shadow-glow"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6, ease: 'easeInOut' }}
      />
    </div>
  );
}
