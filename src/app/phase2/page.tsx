'use client';

import { useState } from 'react';
import Image from 'next/image';

const timeline = [
  { date: 'April 15 2019', text: 'Our souls met in silence and sparks ✨' },
  { date: 'April 29 2019', text: 'You wished me for the first time!!!!!!! ❤️' },
  { date: 'May 21 2019', text: 'Acceptance 😁❤️😍' },
  { date: 'August 1st 2019', text: 'Realisation of true love with tears 🥹💌' },
  { date: 'Nov 3rd 2019', text: 'I gave you a supriseeeee cake and letter 😁❤️' },
  { date: '2019-2025', text: 'Beautiful Journey 💕' },
  { date: 'Aug 7th 2025', text: 'Im in the blocklist and waiting [HURTS]' },
  { date: 'Aug 8th 2025', text: 'The day youll be watching this Please accept my apology and accept me 🥺❤️‍🩹' },
];

const secrets = [
  "You’re the ‘forever’ I never saw coming 🌙",
  "You feel like a wish the stars granted 💫",
  "With you, time just forgets to move ⏳",
  "This sky holds more than stars — it holds us 💞"
];

export default function Phase2() {
  const [showLetter, setShowLetter] = useState(false);
  const [visibleSecret, setVisibleSecret] = useState<number | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-hidden px-4 pt-10 pb-20">
      {/* Background Stars */}
      <Image
        src="/assets/stars-bg.jpg"
        alt="Starry Background"
        layout="fill"
        objectFit="cover"
        className="z-0 opacity-40"
      />

      {/* 💌 Love Letter Section */}
      <div className="relative z-10 flex justify-center items-center my-12">
        <div
          className="cursor-pointer envelope glow transition-transform hover:scale-105"
          onClick={() => setShowLetter(!showLetter)}
        >
          💌
        </div>
      </div>

      {showLetter && (
        <div className="relative z-10 bg-[rgba(255,255,255,0.1)] backdrop-blur-xl border border-pink-500 rounded-xl p-6 max-w-2xl mx-auto text-center text-pink-200 glowing-card animate-fade-in">
          <h2 className="text-2xl font-semibold mb-4">To My Universe 💖</h2>
          <p className="leading-relaxed text-lg">
            "In the stillness of the night, I found your light.<br />
            You became my warmth in winter, my calm in chaos.<br />
            Every heartbeat whispers your name, and every star draws your smile in the sky.<br />
            You’re not just a part of me...<br />
            You are the sky I look up to."
          </p>
        </div>
      )}

      {/* 🕰️ Timeline Section */}
      <div className="relative z-10 mt-20">
        <h2 className="text-center text-3xl font-bold mb-8 glow">🪐 Our Journey So Far</h2>
        <div className="timeline space-y-8 max-w-3xl mx-auto">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/10 border-l-4 border-pink-500 p-4 rounded-md shadow-md hover:scale-[1.01] transition-transform"
            >
              <p className="text-pink-300 font-semibold">{item.date}</p>
              <p className="text-white mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🌟 Hidden Star Messages */}
      <div className="relative z-10 mt-20">
        <h2 className="text-center text-3xl font-bold mb-6 glow">🌟 Secrets in the Sky</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {secrets.map((msg, idx) => (
            <div
              key={idx}
              className="cursor-pointer star glow rounded-full w-12 h-12 flex items-center justify-center text-2xl hover:scale-125 transition"
              onClick={() => setVisibleSecret(idx)}
            >
              ⭐
            </div>
          ))}
        </div>
        {visibleSecret !== null && (
          <div className="mt-8 text-center text-pink-200 animate-fade-in bg-white/10 p-4 rounded-lg max-w-xl mx-auto">
            {secrets[visibleSecret]}
          </div>
        )}
      </div>
    </div>
  );
}
