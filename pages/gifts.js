import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import FloatingParticles from '../components/FloatingParticles';

const gifts = [
  {
    id: 'letter',
    emoji: '💌',
    title: 'A Letter',
    subtitle: 'Words from my heart',
    description: 'A heartfelt birthday message written just for you',
    gradient: 'linear-gradient(135deg, #FF6B9D, #E8537A)',
    shadowColor: 'rgba(232, 83, 122, 0.5)',
    bg: 'rgba(255,183,197,0.15)',
    delay: '0.2s',
    path: '/letter',
    tag: 'Personal ✦',
  },
  {
    id: 'photos',
    emoji: '📸',
    title: 'Our Memories',
    subtitle: 'A gallery of us',
    description: 'Beautiful moments we have shared together',
    gradient: 'linear-gradient(135deg, #A78BFA, #7C3AED)',
    shadowColor: 'rgba(155, 114, 207, 0.5)',
    bg: 'rgba(232,213,245,0.15)',
    delay: '0.35s',
    path: '/photos',
    tag: 'Memories ✦',
  },
  {
    id: 'music',
    emoji: '🎵',
    title: 'Our Playlist',
    subtitle: 'Songs that remind me of you',
    description: 'A curated playlist of songs that are so YOU',
    gradient: 'linear-gradient(135deg, #FFC107, #FF8F00)',
    shadowColor: 'rgba(255, 193, 7, 0.5)',
    bg: 'rgba(255,237,160,0.15)',
    delay: '0.5s',
    path: '/music',
    tag: 'Vibes ✦',
  },
];

export default function GiftsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [clickedId, setClickedId] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleGiftClick = (gift) => {
    setClickedId(gift.id);
    setTimeout(() => router.push(gift.path), 600);
  };

  return (
    <>
      <Head>
        <title>Your Surprise Gifts 🎁</title>
      </Head>

      <div
        className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center py-12 px-4"
        style={{
          background: 'linear-gradient(160deg, #1a0a2e 0%, #2d1250 25%, #3d1a5c 50%, #2a0e3d 75%, #1a0a2e 100%)',
        }}
      >
        {/* Stars background */}
        {mounted && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 80 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 3 + 1}px`,
                  height: `${Math.random() * 3 + 1}px`,
                  opacity: Math.random() * 0.7 + 0.2,
                  animation: `sparkle ${2 + Math.random() * 4}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 4}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E8537A, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: 'radial-gradient(circle, #9B72CF, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FFD166, transparent)' }} />

        {/* Back button */}
        <button
          onClick={() => router.push('/')}
          className="absolute top-6 left-6 text-white/60 hover:text-white transition-colors font-body text-sm flex items-center gap-2 z-10"
        >
          <span>←</span> Back
        </button>

        {/* Header */}
        <div className="relative z-10 text-center mb-10 md:mb-14">
          <div className="text-5xl md:text-6xl mb-4 animate-bounce-soft inline-block select-none">🎁</div>
          <p className="text-pink-300/80 font-body tracking-[0.35em] uppercase text-xs md:text-sm mb-3 animate-fade-in"
            style={{ animationDelay: '0.1s', opacity: 0 }}>
            I prepared for you
          </p>
          <h1
            className="font-display text-4xl md:text-6xl mb-3 animate-fade-up"
            style={{
              background: 'linear-gradient(135deg, #FFB7C5 0%, #C9A8E8 50%, #FFD166 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            3 Gifts for You 💝
          </h1>
          <p className="text-white/50 font-body text-sm md:text-base animate-fade-in"
            style={{ animationDelay: '0.4s', opacity: 0 }}>
            Choose a gift to unwrap ✨
          </p>
        </div>

        {/* Gift Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl">
          {gifts.map((gift) => (
            <div
              key={gift.id}
              onClick={() => handleGiftClick(gift)}
              onMouseEnter={() => setHoveredId(gift.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative gift-card animate-scale-in"
              style={{
                animationDelay: gift.delay,
                opacity: 0,
              }}
            >
              <div
                className="rounded-3xl overflow-hidden relative"
                style={{
                  background: hoveredId === gift.id
                    ? 'rgba(255,255,255,0.12)'
                    : 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(16px)',
                  border: `1px solid ${hoveredId === gift.id ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)'}`,
                  boxShadow: hoveredId === gift.id
                    ? `0 30px 60px ${gift.shadowColor}, 0 0 0 1px rgba(255,255,255,0.1)`
                    : '0 8px 32px rgba(0,0,0,0.3)',
                  transform: clickedId === gift.id ? 'scale(0.95)' : 'scale(1)',
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  cursor: 'pointer',
                }}
              >
                {/* Top gradient accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                  style={{ background: gift.gradient }}
                />

                <div className="p-8 md:p-10 text-center">
                  {/* Tag */}
                  <div
                    className="inline-block text-xs font-body tracking-widest uppercase mb-6 px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {gift.tag}
                  </div>

                  {/* Emoji */}
                  <div
                    className="text-5xl md:text-6xl mb-6 block select-none"
                    style={{
                      transform: hoveredId === gift.id ? 'scale(1.2) rotate(-5deg)' : 'scale(1)',
                      transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      display: 'block',
                    }}
                  >
                    {gift.emoji}
                  </div>

                  {/* Title */}
                  <h2
                    className="font-display text-2xl md:text-3xl mb-2"
                    style={{
                      background: gift.gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {gift.title}
                  </h2>

                  {/* Subtitle */}
                  <p className="font-heading italic text-white/40 text-sm mb-4">
                    {gift.subtitle}
                  </p>

                  {/* Divider */}
                  <div className="h-px w-12 mx-auto mb-4 opacity-20"
                    style={{ background: gift.gradient }} />

                  {/* Description */}
                  <p className="font-body text-white/50 text-sm leading-relaxed mb-8">
                    {gift.description}
                  </p>

                  {/* Open button */}
                  <div
                    className="inline-flex items-center gap-2 text-white font-body text-sm px-6 py-3 rounded-full transition-all duration-300"
                    style={{
                      background: hoveredId === gift.id ? gift.gradient : 'rgba(255,255,255,0.08)',
                      boxShadow: hoveredId === gift.id ? `0 8px 24px ${gift.shadowColor}` : 'none',
                    }}
                  >
                    <span>Open Gift</span>
                    <span style={{
                      transform: hoveredId === gift.id ? 'translateX(4px)' : 'translateX(0)',
                      transition: 'transform 0.3s',
                    }}>→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom hint */}
        <p className="relative z-10 mt-10 text-white/25 font-body text-xs animate-fade-in"
          style={{ animationDelay: '1s', opacity: 0 }}>
          Click any gift to open it 💖
        </p>
      </div>
    </>
  );
}
