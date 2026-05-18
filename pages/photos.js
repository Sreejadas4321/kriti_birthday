import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

// ✅ Add your image paths here — put images in /public/memories/
// e.g. image: '/memories/trip.jpg'  or any external URL
const MEMORIES = [
  {
    id: 1,
    caption: "Our first trip together — chaotic, unforgettable, and somehow still perfect because it was with you ❤️",
    image: '/images/IMG_0988.jpeg',   // 👈 replace with your image
    rotate: '-3deg',
    date: 'First Trip',
    tag: 'Adventure',
  },
  {
    id: 2,
    caption: "Your first visit to my hometown — suddenly every familiar place felt more special with you there ❤️",
    image: '/images/062de27b-4c57-480c-9a82-d723cf483521.JPG',
    rotate: '2deg',
    date: 'Last Birthday',
    tag: 'Milestone',
  },
  {
    id: 3,
    caption: "2am talks and walk - the best nights, honestly 🌙",
    image: '/images/IMG_3673.JPG',
    rotate: '-1.5deg',
    date: 'Always',
    tag: 'Late Nights',
  },
  {
    id: 4,
    caption: "Visiting your hometown and seeing the places that shaped you made me fall for you even more ❤️",
    image: '/images/Snapchat-1020933120.jpg',
    rotate: '3deg',
    date: 'Your Hometown',
    tag: 'Proud Moment',
  },
  {
    id: 5,
    caption: "Our matching energy when we do literally anything together 💅✨",
    image: '/images/Snapchat-1865526333.jpg',
    rotate: '-2deg',
    date: 'Always & Forever',
    tag: 'Best Duo',
  },
  {
    id: 6,
    caption: "A random moment, a beautiful memory, and you — somehow that’s all it takes 🥹",
    image: '/images/IMG_0736.JPG',
    rotate: '1.5deg',
    date: 'forever',
    tag: 'Food & Laughs',
  },
];

export default function PhotosPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    setMounted(true);
    MEMORIES.forEach((_, i) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, i]);
      }, 200 + i * 150);
    });
  }, []);

  return (
    <>
      <Head>
        <title>Our Memories 📸</title>
      </Head>

      <div
        className="min-h-screen relative overflow-hidden py-12 px-4"
        style={{
          background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        }}
      >
        {/* Floating hearts */}
        {mounted && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute select-none text-white/10"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  fontSize: `${1 + Math.random() * 3}rem`,
                  animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 5}s`,
                }}
              >
                {['💕', '❤️', '💖', '✨', '🌟'][i % 5]}
              </div>
            ))}
          </div>
        )}

        {/* Back button */}
        <button
          onClick={() => router.push('/gifts')}
          className="absolute top-6 left-6 text-white/50 hover:text-white transition-colors font-body text-sm flex items-center gap-2 z-10"
        >
          ← Back to Gifts
        </button>

        {/* Header */}
        <div className="text-center mb-10 md:mb-14 relative z-10">
          <div className="text-5xl md:text-6xl mb-4 animate-bounce-soft inline-block select-none">📸</div>
          <p
            className="text-blue-300/60 font-body tracking-[0.35em] uppercase text-xs mb-2 animate-fade-in"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            A scrapbook of us
          </p>
          <h1
            className="font-display text-4xl md:text-6xl animate-fade-up"
            style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #f0abfc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            Our Memories ✨
          </h1>
          <p
            className="text-white/30 font-body text-sm mt-2 animate-fade-in"
            style={{ animationDelay: '0.4s', opacity: 0 }}
          >
            Every picture tells a story 💕
          </p>
        </div>

        {/* Polaroid grid */}
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {MEMORIES.map((memory, i) => (
            <div
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
              className="polaroid cursor-pointer"
              style={{
                '--rotate': memory.rotate,
                opacity: visibleCards.includes(i) ? 1 : 0,
                transform: visibleCards.includes(i)
                  ? `rotate(${memory.rotate}) translateY(0)`
                  : `rotate(${memory.rotate}) translateY(30px)`,
                transition: 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              {/* Photo */}
              <div className="w-full aspect-square rounded-lg mb-3 relative overflow-hidden">
                <img
                  src={memory.image}
                  alt={memory.tag}
                  className="w-full h-full object-cover"
                />
                {/* Sheen */}
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 30% 30%, white, transparent 50%)' }}
                />
                {/* Date badge */}
                <div className="absolute bottom-2 right-2 bg-black/30 text-white/80 text-xs font-body px-2 py-1 rounded-full backdrop-blur-sm">
                  {memory.date}
                </div>
              </div>

              {/* Caption */}
              <p className="font-body text-gray-600 text-xs md:text-sm leading-relaxed text-center px-1">
                {memory.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className="relative z-10 text-center mt-12 md:mt-16 animate-fade-in"
          style={{ animationDelay: '1.5s', opacity: 0 }}
        >
          <div
            className="inline-block px-8 py-4 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <p className="font-display text-xl text-white/70 mb-1">
              Here&apos;s to more memories ahead 🥂
            </p>
            <p className="font-body text-white/30 text-xs">
              This is just the beginning of our story ✨
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={() => router.push('/gifts')}
              className="px-6 py-3 rounded-2xl font-body text-sm text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #7C3AED)',
                boxShadow: '0 8px 24px rgba(124,58,237,0.3)',
              }}
            >
              ← Back to Gifts 🎁
            </button>
          </div>
        </div>

        {/* Modal lightbox */}
        {selectedMemory && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
            onClick={() => setSelectedMemory(null)}
          >
            <div
              className="polaroid max-w-sm w-full animate-scale-in"
              style={{ '--rotate': '0deg' }}
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedMemory.image}
                alt={selectedMemory.tag}
                className="w-full aspect-square object-cover rounded-lg mb-4"
              />
              <p className="font-body text-gray-600 text-sm leading-relaxed text-center px-2 mb-2">
                {selectedMemory.caption}
              </p>
              <p className="text-center text-gray-400 text-xs font-body">{selectedMemory.date}</p>
              <button
                onClick={() => setSelectedMemory(null)}
                className="mt-4 w-full text-center text-gray-400 text-xs font-body hover:text-gray-600 transition-colors"
              >
                Tap anywhere to close ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}