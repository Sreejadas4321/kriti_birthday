import { useEffect, useState } from 'react';

const EMOJIS = ['🌸', '✨', '💫', '🎀', '💕', '⭐', '🌟', '💝', '🎊', '🌺', '🦋', '💖'];

export default function FloatingParticles({ count = 20 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      size: 0.8 + Math.random() * 0.8,
    }));
    setParticles(generated);
  }, [count]);

  return (
    <div className="particles-bg">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle select-none"
          style={{
            left: `${p.left}%`,
            top: '-40px',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}
