'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [message, setMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowContent(true);
    }, 5000); // 5-second delay for intro video

    return () => clearTimeout(timeout);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (keyword.trim().toLowerCase() === 'adhithy') {
      setMessage('✨ Welcome to our secret sky ✨');
      setIsCorrect(true);

      // Play video with sound
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.currentTime = 0;
        videoRef.current.play();
      }

      // Redirect to Phase 1
      setTimeout(() => {
        router.push('/phase1');
      }, 2000);
    } else {
      setMessage("This will be our future love name... 💖");
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 🌑 Entry Video Background */}
      <video
        ref={videoRef}
        src="/assets/entry.mp4"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted={!isCorrect}
        playsInline
      />

      {/* 🌌 Background Image Fallback */}
      <div
        className="absolute top-0 left-0 w-full h-full z-[-1] bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('/assets/bg-user.jpg')`
        }}
      />

      {/* ✨ Main Secret Form Content */}
      {showContent && (
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <form
            onSubmit={handleSubmit}
            className="backdrop-blur-lg bg-[rgba(0,0,0,0.6)] border border-pink-500 shadow-2xl rounded-xl p-8 max-w-md w-full text-center animate-fade-in"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 glow">
              Unlock the Sky 🌌
            </h1>

            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Enter the secret keyword..."
              className="w-full px-4 py-3 rounded-lg text-center text-white placeholder-pink-300 bg-transparent border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-sm shadow-md glow-input"
            />

            <button
              type="submit"
              className="mt-6 w-full bg-black text-white py-2 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
            >
              Unlock
            </button>

            {message && (
              <p className="mt-4 text-white text-sm animate-fade-in bg-[rgba(0,0,0,0.5)] px-4 py-2 rounded-lg">
                {message}
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
