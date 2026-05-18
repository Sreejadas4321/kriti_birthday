import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const PLAYLIST = [
  {
    id: 1,
    title: "Cupid's Chokehold",
    artist: "Gym Class Heroes",
    duration: "3:58",
    vibe: "Chaotic best-friend energy and nonstop memories 💫",
    emoji: "💫",
    color: "#FF6B9D",
    bg: 'linear-gradient(135deg, #FF6B9D, #E8537A)',
    audio: "/music/cupid_s_chokehold.mp3",
  },

  {
    id: 2,
    title: "We Fell In Love In October",
    artist: "girl in red",
    duration: "2:04",
    vibe: "Late-night talks, comfort, and safe-space vibes 🌙",
    emoji: "🌙",
    color: "#9B72CF",
    bg: 'linear-gradient(135deg, #9B72CF, #7C3AED)',
    audio: "/music/x_-_we_fell_in_love_in_october_(mp3.pm).mp3",
  },

  {
    id: 3,
    title: "Sang Rahiyo",
    artist: "SambalpuriStar",
    duration: "3:45",
    vibe: "Soft memories and peaceful friendship moments 🌸",
    emoji: "🌸",
    color: "#F472B6",
    bg: 'linear-gradient(135deg, #F9A8D4, #EC4899)',
    audio: "/music/Sang Rahiyo-(SambalpuriStar.In).mp3",
  },

  {
    id: 4,
    title: "Umbrella",
    artist: "Ember Island",
    duration: "3:10",
    vibe: "Those random moments that somehow became unforgettable ✨",
    emoji: "✨",
    color: "#06B6D4",
    bg: 'linear-gradient(135deg, #67E8F9, #06B6D4)',
    audio: "/music/lovexiide-679_ember-island-umbrella-2020-reggae-remix.mp3",
  },

  {
    id: 5,
    title: "Dil Na Janeya",
    artist: "KosalWorld",
    duration: "4:20",
    vibe: "A friendship full of emotions, laughter, and comfort 💕",
    emoji: "💕",
    color: "#8B5CF6",
    bg: 'linear-gradient(135deg, #A78BFA, #7C3AED)',
    audio: "/music/AUDIO-2026-05-19-01-48-04.mp3",
  },

  {
    id: 6,
    title: "Jaane Kyun",
    artist: "Vishal-Shekhar",
    duration: "4:37",
    vibe: "The kind of friendship that feels like home 🫶",
    emoji: "🫶",
    color: "#F59E0B",
    bg: 'linear-gradient(135deg, #FCD34D, #F59E0B)',
    audio: "/music/Jaane Kyun Dostana Original Motion Picturetrack 320 Kbps.mp3",
  },
];
function VinylDisc({ color, isPlaying }) {
  return (
    <div className="relative" style={{ width: '120px', height: '120px' }}>
      <div
        className={`w-full h-full rounded-full flex items-center justify-center ${
          isPlaying ? 'vinyl playing' : 'vinyl'
        }`}
        style={{
          background: `conic-gradient(from 0deg, #1a1a1a 0%, ${color}33 20%, #1a1a1a 40%, ${color}22 60%, #1a1a1a 80%, ${color}33 100%)`,
          boxShadow: isPlaying ? `0 0 30px ${color}66` : 'none',
          transition: 'box-shadow 0.5s',
        }}
      >
        <div className="absolute inset-4 rounded-full border border-white/5" />
        <div className="absolute inset-7 rounded-full border border-white/5" />
        <div className="absolute inset-10 rounded-full border border-white/5" />

        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-lg select-none z-10"
          style={{ background: color }}
        >
          🎵
        </div>
      </div>
    </div>
  );
}

export default function MusicPage() {
  const router = useRouter();

  const [currentTrack, setCurrentTrack] = useState(PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgressWidth((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgressWidth(0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

const handlePlay = async (track) => {
  if (!audioRef.current) return;

  const audio = audioRef.current;

  try {
    // IF clicking same song → toggle pause/play
    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
      return;
    }

    // SWITCH SONG IMMEDIATELY
    setCurrentTrack(track);

    // CHANGE SOURCE
    audio.src = track.audio;

    // LOAD NEW SONG
    await audio.load();

    // AUTO PLAY NEW SONG
    await audio.play();

    setIsPlaying(true);
    setProgressWidth(0);

  } catch (err) {
    console.error("Playback error:", err);
  }
};

  const playNext = () => {
    const idx = PLAYLIST.findIndex((t) => t.id === currentTrack.id);
    const next = PLAYLIST[(idx + 1) % PLAYLIST.length];
    handlePlay(next);
  };

  const playPrev = () => {
    const idx = PLAYLIST.findIndex((t) => t.id === currentTrack.id);
    const prev =
      PLAYLIST[(idx - 1 + PLAYLIST.length) % PLAYLIST.length];
    handlePlay(prev);
  };

  return (
    <>
      <Head>
        <title>Your Birthday Playlist 🎵</title>
      </Head>

      <div
        className="min-h-screen relative overflow-hidden flex flex-col items-center py-12 px-4"
        style={{
          background:
            'linear-gradient(160deg, #0a0a0f 0%, #0f0a1a 40%, #1a0a2e 100%)',
        }}
      >
        {/* Equalizer background */}
        {mounted && (
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-1 h-40 opacity-10 pointer-events-none overflow-hidden">
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={i}
                className="w-2 rounded-t-full"
                style={{
                  background: currentTrack.color,
                  height: `${20 + Math.random() * 80}%`,
                  animation: isPlaying
                    ? `bounceSoft ${0.3 + Math.random() * 0.7}s ease-in-out infinite`
                    : 'none',
                  animationDelay: `${Math.random() * 0.5}s`,
                }}
              />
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
        <div className="text-center mb-8 relative z-10">
          <div className="text-5xl md:text-6xl mb-4 animate-bounce-soft inline-block select-none">
            🎵
          </div>

          <p
            className="text-yellow-300/60 font-body tracking-[0.35em] uppercase text-xs mb-2 animate-fade-in"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            Curated just for you
          </p>

          <h1
            className="font-display text-4xl md:text-6xl animate-fade-up"
            style={{
              background:
                'linear-gradient(135deg, #FFD166 0%, #FF6B9D 50%, #9B72CF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            Birthday Playlist 🎧
          </h1>
        </div>

        <div className="relative z-10 w-full max-w-2xl space-y-4">
          {/* Player */}
          <div
            className="rounded-3xl p-6 md:p-8 mb-6 animate-fade-up"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${currentTrack.color}44`,
              boxShadow: `0 20px 60px ${currentTrack.color}22`,
            }}
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <VinylDisc
                color={currentTrack.color}
                isPlaying={isPlaying}
              />

              <div className="flex-1 text-center sm:text-left">
                <div className="text-white/30 font-body text-xs tracking-widest uppercase mb-1">
                  {isPlaying ? 'Now Playing' : 'Paused'}
                </div>

                <h2
                  className="font-heading font-bold text-xl md:text-2xl mb-1"
                  style={{ color: currentTrack.color }}
                >
                  {currentTrack.title}
                </h2>

                <p className="font-body text-white/50 text-sm mb-3">
                  {currentTrack.artist}
                </p>

                <p className="font-body text-white/30 text-xs italic mb-4">
                  {currentTrack.vibe}
                </p>

                {/* Progress */}
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: `${progressWidth}%`,
                      background: currentTrack.color,
                    }}
                  />
                </div>

                <div className="flex justify-between text-white/20 text-xs font-body">
                  <span>
                    {audioRef.current
                      ? Math.floor(audioRef.current.currentTime)
                      : 0}
                    s
                  </span>
                  <span>{currentTrack.duration}</span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={playPrev}
                className="text-white/40 hover:text-white transition-colors text-xl"
              >
                ⏮
              </button>

              <button
                onClick={() => handlePlay(currentTrack)}
                className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-300 hover:scale-110"
                style={{
                  background: currentTrack.bg,
                  boxShadow: `0 8px 24px ${currentTrack.color}55`,
                }}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>

              <button
                onClick={playNext}
                className="text-white/40 hover:text-white transition-colors text-xl"
              >
                ⏭
              </button>
            </div>
          </div>

          {/* Track list */}
          <div className="space-y-2">
            {PLAYLIST.map((track, i) => (
              <div
                key={track.id}
                onClick={() => handlePlay(track)}
                className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300"
                style={{
                  background:
                    currentTrack?.id === track.id
                      ? `${track.color}15`
                      : 'rgba(255,255,255,0.03)',
                  border:
                    currentTrack?.id === track.id
                      ? `1px solid ${track.color}44`
                      : '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                  style={{
                    background:
                      currentTrack?.id === track.id
                        ? track.bg
                        : 'rgba(255,255,255,0.05)',
                    color:
                      currentTrack?.id === track.id
                        ? 'white'
                        : 'rgba(255,255,255,0.3)',
                  }}
                >
                  {currentTrack?.id === track.id && isPlaying
                    ? '♫'
                    : i + 1}
                </div>

                <div className="text-xl select-none flex-shrink-0">
                  {track.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="font-heading font-semibold text-sm truncate"
                    style={{
                      color:
                        currentTrack?.id === track.id
                          ? track.color
                          : 'rgba(255,255,255,0.8)',
                    }}
                  >
                    {track.title}
                  </p>

                  <p className="font-body text-white/30 text-xs">
                    {track.artist}
                  </p>
                </div>

                <div className="font-body text-white/25 text-xs flex-shrink-0">
                  {track.duration}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="text-center py-6">
            <p className="font-display text-xl text-white/40 mb-1">
              🎵 Every song is you 🎵
            </p>

            <p className="font-body text-white/20 text-xs">
              Made with love for your special day
            </p>
          </div>

          <div className="text-center pb-4">
            <button
              onClick={() => router.push('/gifts')}
              className="px-6 py-3 rounded-2xl font-body text-sm text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg, #FFD166, #FF8F00)',
                boxShadow: '0 8px 24px rgba(255,193,7,0.3)',
              }}
            >
              ← Back to Gifts 🎁
            </button>
          </div>
        </div>

        {/* REAL AUDIO PLAYER */}
        <audio ref={audioRef} src={currentTrack.audio} preload="auto"  autoPlay/>
      </div>
    </>
  );
}