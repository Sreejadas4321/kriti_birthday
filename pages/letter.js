import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const LETTER_LINES = [
  { delay: 0.3, text: "My Boo," },
  { delay: 0.6, text: "Today is a day that deserves every sparkle, every confetti piece, and every single candle on your cake — because YOU deserve all of it and so much more." },
  { delay: 1.0, text: "I still remember the day we met, and honestly? That was one of the best things that ever happened to me. You walked in and somehow just became the person I tell everything to." },
  { delay: 1.4, text: "You are the kind of person who makes every room brighter just by being in it. The kind who remembers the little things, who shows up when it matters, and who laughs at my jokes even when they're terrible." },
  { delay: 1.8, text: "Thank you for being my partner-in-crime, my late-night-talk buddy, my reality check, and my biggest hype woman all at once. You really are one of a kind." },
  { delay: 2.2, text: "On this birthday, I hope you feel as loved as you make everyone around you feel. I hope the year ahead brings you everything you've been waiting for — the good stuff, the adventure, the joy." },
  { delay: 2.6, text: "You deserve the world, and I'll be right here cheering you on every single step of the way." },
  { delay: 2.9, text: "Happy Birthday, my absolute favorite person. 🎂✨" },
  { delay: 3.2, text: "With all the love I have,\n~ Your Best Friend 💝" },
];

export default function LetterPage() {
  const router = useRouter();
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    setTimeout(() => setShowLetter(true), 600);
  };

  return (
    <>
      <Head>
        <title>A Letter For You 💌</title>
      </Head>

      <div
        className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center py-12 px-4"
        style={{
          background: 'linear-gradient(160deg, #fce4ec 0%, #f8bbd9 30%, #f3e5f5 70%, #fce4ec 100%)',
        }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {mounted && Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-pink-200/40 select-none font-display text-4xl"
              style={{
                left: `${Math.random() * 90}%`,
                top: `${Math.random() * 90}%`,
                transform: `rotate(${Math.random() * 30 - 15}deg)`,
                fontSize: `${1 + Math.random() * 2}rem`,
              }}
            >
              {['❤️', '💕', '✨', '💫', '🌸', '💖'][i % 6]}
            </div>
          ))}
        </div>

        {/* Back button */}
        <button
          onClick={() => router.push('/gifts')}
          className="absolute top-6 left-6 text-rose-400/70 hover:text-rose-500 transition-colors font-body text-sm flex items-center gap-2 z-10"
        >
          ← Back to Gifts
        </button>

        {/* Header */}
        <div className="relative z-10 text-center mb-8">
          <p className="text-rose-400/70 font-body tracking-[0.3em] uppercase text-xs mb-2">
            A letter for you
          </p>
          <h1 className="font-display text-4xl md:text-5xl"
            style={{
              background: 'linear-gradient(135deg, #E8537A, #C23B67)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
            From My Heart 💌
          </h1>
        </div>

        {/* Envelope / Letter */}
        {!showLetter ? (
          <div className="relative z-10 text-center">
            {/* Envelope */}
            <div
              onClick={handleOpenEnvelope}
              className="relative inline-block cursor-pointer group"
              style={{
                animation: 'bounceSoft 2s ease-in-out infinite',
              }}
            >
              <div
                className="relative w-64 h-44 md:w-80 md:h-56 rounded-2xl shadow-2xl flex flex-col items-center justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #E8537A, #C23B67)',
                  boxShadow: '0 20px 60px rgba(232,83,122,0.4)',
                  transform: envelopeOpen ? 'scale(0.8)' : 'scale(1)',
                  opacity: envelopeOpen ? 0 : 1,
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                {/* Envelope flap */}
                <div
                  className="absolute top-0 left-0 right-0 h-1/2"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D, #E8537A)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />
                {/* Heart seal */}
                <div className="relative z-10 text-5xl md:text-6xl animate-heart-beat select-none">
                  💌
                </div>
                <p className="relative z-10 text-white/90 font-body text-xs md:text-sm mt-2 tracking-wide">
                  Click to open ✨
                </p>

                {/* Shimmer */}
                <div className="absolute inset-0 shimmer opacity-30 group-hover:opacity-60 transition-opacity" />
              </div>
            </div>

            <p className="mt-6 text-rose-400/70 font-body text-sm italic">
              ✨ Your letter is waiting inside...
            </p>
          </div>
        ) : (
          /* Letter Paper */
          <div
            className="relative z-10 w-full max-w-2xl animate-letter-open"
            style={{ opacity: 0 }}
          >
            <div
              className="letter-paper rounded-3xl shadow-2xl overflow-hidden"
              style={{
                boxShadow: '0 30px 80px rgba(232,83,122,0.2), 0 10px 30px rgba(0,0,0,0.1)',
              }}
            >
              {/* Letter header */}
              <div
                className="px-8 py-6 flex items-center justify-between"
                style={{
                  background: 'linear-gradient(135deg, #fce4ec, #f8bbd9)',
                  borderBottom: '1px solid rgba(232,83,122,0.15)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl select-none">💌</span>
                  <div>
                    <p className="font-display text-rose-500 text-lg">Birthday Letter</p>
                    <p className="font-body text-rose-400/60 text-xs">Written with love ✨</p>
                  </div>
                </div>
                <div className="text-rose-300/60 font-body text-xs">
                  {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>

              {/* Letter body */}
              <div className="px-8 md:px-12 py-8 md:py-10 space-y-5 relative">
                {LETTER_LINES.map((line, i) => (
                  <p
                    key={i}
                    className={`
                      font-body leading-relaxed animate-fade-up
                      ${i === 0 ? 'font-display text-2xl text-rose-600' : 'text-gray-600 text-sm md:text-base'}
                      ${i === LETTER_LINES.length - 1 ? 'font-display text-xl text-rose-500 pt-2' : ''}
                    `}
                    style={{
                      animationDelay: `${line.delay}s`,
                      opacity: 0,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {i === LETTER_LINES.length - 2 && (
                      <span className="block text-2xl mb-2 select-none animate-heart-beat">🎂✨</span>
                    )}
                    {line.text}
                  </p>
                ))}

                {/* Decorative bottom */}
                <div
                  className="flex items-center justify-center gap-4 pt-6 animate-fade-in"
                  style={{ animationDelay: '3.5s', opacity: 0 }}
                >
                  {['💕', '🎂', '✨', '🎉', '💖'].map((e, i) => (
                    <span key={i} className="text-xl select-none" style={{
                      animation: `bounceSoft ${1.5 + i * 0.2}s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                      display: 'inline-block',
                    }}>
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation hint */}
            <div className="text-center mt-8 space-y-3 animate-fade-in" style={{ animationDelay: '4s', opacity: 0 }}>
              <button
                onClick={() => router.push('/gifts')}
                className="px-6 py-3 rounded-2xl font-body text-sm text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #E8537A, #C23B67)' }}
              >
                ← Back to Gifts 🎁
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
