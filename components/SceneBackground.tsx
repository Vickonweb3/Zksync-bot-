'use client';

import { useEffect, useMemo, useState } from 'react';

export function useLowEndMode() {
  const [lowEnd, setLowEnd] = useState(false);

  useEffect(() => {
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const cores = navigator.hardwareConcurrency ?? 8;
    setLowEnd(memory <= 4 || cores <= 4);
  }, []);

  return lowEnd;
}

export default function SceneBackground() {
  const lowEnd = useLowEndMode();
  const source = useMemo(
    () =>
      lowEnd
        ? 'https://cdn.coverr.co/videos/coverr-night-drive-1579/1080p.mp4'
        : 'https://cdn.coverr.co/videos/coverr-night-drive-1579/2160p.mp4',
    [lowEnd]
  );

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <video
        key={source}
        className="h-full w-full object-cover scale-110 blur-[2px] brightness-50"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src={source} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-[#090d1f]/55 to-black/70" />
    </div>
  );
}
