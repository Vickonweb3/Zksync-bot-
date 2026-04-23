'use client';

import dynamic from 'next/dynamic';
import { FormEvent, Suspense, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingOverlay from '@/components/LoadingOverlay';
import SceneBackground, { useLowEndMode } from '@/components/SceneBackground';

const Experience3D = dynamic(() => import('@/components/Experience3D'), { ssr: false });

type Mode = 'login' | 'dashboard';

export default function Home() {
  const [mode, setMode] = useState<Mode>('login');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lowEnd = useLowEndMode();

  useEffect(() => {
    setMounted(true);
    const saved = sessionStorage.getItem('pow-auth');
    if (saved === 'true') setMode('dashboard');
  }, []);

  const reduced3D = useMemo(() => lowEnd && mode === 'dashboard', [lowEnd, mode]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      sessionStorage.setItem('pow-auth', 'true');
      setMode('dashboard');
      setLoading(false);
    }, 900);
  };

  return (
    <main className="relative h-screen w-screen">
      <SceneBackground />

      {!reduced3D && (
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <Experience3D mode={mode} onEnter={() => setMode('dashboard')} />
          </Suspense>
        </div>
      )}

      {mounted && mode === 'login' && (
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card absolute left-1/2 top-1/2 z-20 w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl p-6 shadow-glow"
        >
          <h1 className="mb-2 text-2xl font-semibold">Access Portal</h1>
          <p className="mb-6 text-sm text-slate-300">Authenticate to enter the Proof of Work experience.</p>
          <div className="space-y-3">
            <input className="neon-input" type="email" placeholder="Email" required />
            <input className="neon-input" type="password" placeholder="Password" required />
          </div>
          <button
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-neonBlue to-neonPurple py-3 font-medium text-black transition hover:scale-[1.02]"
            type="submit"
          >
            {loading ? 'Loading Experience...' : 'Enter Experience'}
          </button>
        </motion.form>
      )}

      <AnimatePresence>
        {mode === 'dashboard' && (
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="glass-card absolute inset-x-6 top-6 z-30 rounded-2xl p-4 md:inset-x-16"
          >
            <h2 className="text-lg font-semibold">Proof of Work Dashboard</h2>
            <p className="text-sm text-slate-300">
              Explore interactive panels to preview editing, automation bots, voiceover, and animation work.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="rounded-full border border-neonBlue/40 px-3 py-1">Neon UI</span>
              <span className="rounded-full border border-neonPurple/40 px-3 py-1">R3F Panels</span>
              <span className="rounded-full border border-pink-400/40 px-3 py-1">Responsive Fallback</span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {loading && <LoadingOverlay />}

      <audio src="/audio/future-loop.mp3" autoPlay loop preload="none" className="hidden" />
      <audio src="/sfx/hover.mp3" preload="none" className="hidden" />
    </main>
  );
}
