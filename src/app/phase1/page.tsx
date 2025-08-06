'use client';

import Image from 'next/image';
import Link from 'next/link';

const memories = [
  {
    image: '/assets/memory1.jpg',
    caption: '🌙 Our first hug under the stars [I remember it was sunday 😌❤️]',
  },
  {
    image: '/assets/memory2.jpg',
    caption: '💫 The madness I share with you [which brings me in this situation 😤]',
  },
  {
    image: '/assets/memory3.jpg',
    caption: '🌸 A walk that made forever feel short [I think in mandya we did 😂]',
  },
  {
    image: '/assets/memory4.jpg',
    caption: '👀 Remember this with us [Hint: First temple visit 😁]',
  },
];

export default function Phase1() {
  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Image
          src="/assets/stars-bg.jpg"
          alt="Starry Sky"
          layout="fill"
          objectFit="cover"
          className="opacity-40"
        />
      </div>

      {/* Floating Poem */}
      <div className="absolute top-10 w-full text-center z-10 px-4">
        <h2 className="text-3xl md:text-4xl font-bold glow">“In your orbit, I found my gravity.”</h2>
      </div>

      {/* Memory Gallery */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-8 mt-32">
        {memories.map((memory, idx) => (
          <div key={idx} className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-xl hover:scale-105 transition-transform">
            <Image
              src={memory.image}
              alt={`Memory ${idx + 1}`}
              width={400}
              height={250}
              className="rounded-md"
            />
            <p className="mt-3 text-pink-200 text-center">{memory.caption}</p>
          </div>
        ))}
      </div>

      {/* 👉 Navigate to Phase 2 */}
      <div className="relative z-10 text-center mt-12 mb-10">
        <Link href="/phase2">
          <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full text-lg font-semibold transition duration-300 shadow-lg animate-fade-in">
            Continue to Phase 2 🌌
          </button>
        </Link>
      </div>
    </div>
  );
}
