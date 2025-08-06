'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const surprises = [
  {
    id: 1,
    title: 'Star of First Glance ✨',
    poem: 'The moment our eyes met,\nTime bent and the world blurred.',
  },
  {
    id: 2,
    title: 'Planet of Whispers 🌍',
    poem: 'Every whisper of yours,\nStill echoes in my heart.',
  },
  {
    id: 3,
    title: 'Comet of Kisses ☄️',
    poem: 'Your kiss was a comet,\nBlazing across my sky of silence.',
  },
];

export default function Phase3() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* Starry background */}
      <Image
        src="/assets/stars-bg.jpg"
        alt="Starry Background"
        layout="fill"
        objectFit="cover"
        className="opacity-40"
      />

      {/* Navigation */}
      <div className="absolute top-4 left-4 z-10 text-sm space-x-4">
        <Link href="/phase1" className="underline text-pink-200 hover:text-pink-400">← Memories</Link>
        <Link href="/phase2" className="underline text-pink-200 hover:text-pink-400">Letters →</Link>
      </div>

      {/* Title */}
      <div className="text-center pt-16 px-6 z-10 relative">
        <h1 className="text-4xl md:text-5xl font-bold glow mb-6">💫 The Celestial Secrets 💫</h1>
        <p className="text-pink-200 text-lg">Tap on a star to reveal a hidden emotion 🌌</p>
      </div>

      {/* Interactive stars/planets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 py-16 z-10 relative">
        {surprises.map((s) => (
          <div
            key={s.id}
            className="cursor-pointer p-4 bg-white/10 rounded-xl backdrop-blur-md hover:scale-105 transition-transform shadow-lg"
            onClick={() => setSelected(selected === s.id ? null : s.id)}
          >
            <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
            {selected === s.id && (
              <p className="text-pink-100 whitespace-pre-line mt-2 animate-fade-in">{s.poem}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
