import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import FloatingParticles from '../components/FloatingParticles';

const FRIEND_NAME = "Boo";

export default function LandingPage() {
  const router = useRouter();
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noClickCount, setNoClickCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [yesHovered, setYesHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const noButtonRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowHint(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current) return;
    const container = containerRef.current.getBoundingClientRect();
    const btnW = 140;
    const btnH = 56;

    const maxX = container.width - btnW;
    const maxY = container.height - btnH;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoPos({ x: newX, y: newY });
    setNoClickCount(prev => prev + 1);
  };

  const noMessages = [
    "Nope! Try again 😜",
    "Not so fast! 🏃‍♀️",
    "Catch me if you can! 💨",
    "Haha, nice try! 😂",
    "The NO button has left the chat 😂",
    "You can't click me! ✨",
    "Keep trying bestie! 🎀",
    "I'm too quick for you! 💖",
  ];

  const handleYesClick = () => {
    router.push('/gifts');
  };

  const cakeRows = ['🎂', '🎁', '🎊', '🥳', '💝'];

  return (
    <>
      <Head>
        <title>Happy Birthday {FRIEND_NAME}! 🎂</title>
      </Head>

      <div
        className="min-h-screen relative overflow-hidden flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #fce4ec 0%, #e8d5f5 30%, #ffe0f0 60%, #fff3e0 100%)',
        }}
      >
        {/* Noise overlay */}
        <div className="noise-overlay" />

        {/* Particles */}
        {mounted && <FloatingParticles count={24} />}

        {/* Big decorative circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{ background: 'radial-gradient(circle, #FFB7C5, transparent)' }} />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-20 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #C9A8E8, transparent)' }} />
        <div className="absolute top-1/3 -right-16 w-60 h-60 rounded-full opacity-15 animate-float"
          style={{ background: 'radial-gradient(circle, #FFD166, transparent)', animationDelay: '3s' }} />

        {/* Star decorations */}
        <div className="absolute top-8 left-8 text-3xl star select-none">⭐</div>
        <div className="absolute top-16 right-12 text-2xl star select-none">✨</div>
        <div className="absolute bottom-12 left-16 text-2xl star select-none">💫</div>
        <div className="absolute bottom-8 right-8 text-3xl star select-none">🌟</div>
        <div className="absolute top-1/2 left-6 text-xl star select-none">💕</div>

        {/* Main content card */}
        <div
          ref={containerRef}
          className="relative z-10 glass rounded-3xl p-8 md:p-12 mx-4 max-w-2xl w-full text-center shadow-2xl"
          style={{
            border: '2px solid rgba(255,183,197,0.4)',
          }}
        >
          {/* Cake emoji big */}
          <div className="text-6xl md:text-7xl mb-4 animate-bounce-soft inline-block select-none">
            🎂
          </div>

          {/* Subtitle */}
          <p
            className="text-sm md:text-base font-body text-rose-400 tracking-[0.3em] uppercase mb-2 animate-fade-in"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            A special message for
          </p>

          {/* Name */}
          <h1
            className="font-display text-5xl md:text-7xl mb-2 animate-fade-up"
            style={{
              background: 'linear-gradient(135deg, #E8537A 0%, #9B72CF 50%, #E6AC00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDelay: '0.3s',
              opacity: 0,
            }}
          >
            {FRIEND_NAME}! 🎀
          </h1>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 my-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink-300" />
            <span className="text-pink-300 text-lg select-none">✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink-300" />
          </div>

          {/* Question */}
          <h2
            className="font-heading text-2xl md:text-3xl text-gray-700 mb-2 animate-fade-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            Is it your{' '}
            <span className="italic" style={{ color: '#E8537A' }}>
              Birthday
            </span>{' '}
            today? 🥳
          </h2>

          <p
            className="font-body text-gray-500 mb-8 text-sm md:text-base animate-fade-up"
            style={{ animationDelay: '0.7s', opacity: 0 }}
          >
            I have something very special waiting for you... 💝
          </p>

          <div className="flex justify-center gap-2 mb-8 animate-fade-in select-none" style={{ animationDelay: '0.8s', opacity: 0 }}>
            {cakeRows.map((emoji, i) => (
              <span
                key={i}
                className="text-2xl"
                style={{
                  animation: `bounceSoft ${1.5 + i * 0.2}s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                  display: 'inline-block',
                }}
              >
                {emoji}
              </span>
            ))}
          </div>

          {/* Buttons container */}
          <div
            className="relative flex items-center justify-center gap-6 animate-fade-up"
            style={{ animationDelay: '0.9s', opacity: 0, minHeight: '80px' }}
          >
            {/* YES Button */}
            <button
              onClick={handleYesClick}
              onMouseEnter={() => setYesHovered(true)}
              onMouseLeave={() => setYesHovered(false)}
              className="relative px-8 py-4 rounded-2xl font-heading font-bold text-lg md:text-xl text-white shadow-lg transition-all duration-300 overflow-hidden z-10"
              style={{
                background: 'linear-gradient(135deg, #E8537A, #C23B67)',
                boxShadow: yesHovered
                  ? '0 0 40px rgba(232,83,122,0.8), 0 8px 25px rgba(232,83,122,0.5)'
                  : '0 4px 20px rgba(232,83,122,0.4)',
                transform: yesHovered ? 'scale(1.08) translateY(-3px)' : 'scale(1)',
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>Yes! 🎉</span>
              </span>
              {yesHovered && (
                <div className="absolute inset-0 shimmer" />
              )}
            </button>

            {/* NO Button - runs away */}
            <button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              className="relative px-8 py-4 rounded-2xl font-heading font-bold text-lg md:text-xl text-gray-500 shadow-md z-10 select-none"
              style={{
                background: 'rgba(255,255,255,0.6)',
                border: '2px solid rgba(200,200,200,0.5)',
                transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              }}
            >
              {noClickCount === 0
                ? 'No 😅'
                : noMessages[Math.min(noClickCount - 1, noMessages.length - 1)]}
            </button>
          </div>

          {/* Hint text */}
          {showHint && noClickCount > 0 && (
            <p className="mt-6 text-xs text-pink-400 font-body animate-fade-in italic">
              Psst... the NO button has a mind of its own! 😂 Just click YES already! 💖
            </p>
          )}

          {/* No click count message */}
          {noClickCount >= 3 && (
            <p className="mt-4 text-sm font-display text-purple-400 animate-fade-in">
              {noClickCount >= 6
                ? "Okay okay, you're really persistent! 😂💕"
                : `You've tried ${noClickCount} times... just click YES! 🎀`}
            </p>
          )}
        </div>

        {/* Bottom wave decoration */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 opacity-30"
          style={{
            background: 'linear-gradient(0deg, rgba(232,83,122,0.3) 0%, transparent 100%)',
          }}
        />
      </div>
    </>
  );
}
