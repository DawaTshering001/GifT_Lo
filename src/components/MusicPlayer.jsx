import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX, ExternalLink, X } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';
import { RomanticMelodySynth } from '../utils/musicSynth';

export default function MusicPlayer({ externalPlayTrigger }) {
  const { music } = loveConfig;
  const hasAudioFile = Boolean(music.audioUrl && music.audioUrl.trim());
  const hasEmbed = Boolean(music.embedUrl && music.embedUrl.trim());

  const audioRef = useRef(null);
  const synthRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // Initialize built-in melody synth when needed
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, []);

  const startPlayback = async () => {
    setAudioError(false);

    if (hasAudioFile && audioRef.current) {
      try {
        audioRef.current.muted = isMuted;
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to built-in gentle melody if audio file fails to load
        setAudioError(true);
      }
    }

    if (music.useBuiltInMelodyIfEmpty || !hasAudioFile) {
      if (!synthRef.current) {
        synthRef.current = new RomanticMelodySynth();
      }
      synthRef.current.setMuted(isMuted);
      if (synthRef.current.start()) {
        setIsPlaying(true);
      }
    }
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.pause();
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
    }
    if (synthRef.current) {
      synthRef.current.setMuted(next);
    }
  };

  // Trigger playback if user explicitly clicked "Open with romantic background melody"
  useEffect(() => {
    if (externalPlayTrigger > 0 && !isPlaying) {
      startPlayback();
    }
  }, [externalPlayTrigger]);

  return (
    <>
      {hasAudioFile && (
        <audio
          ref={audioRef}
          src={music.audioUrl}
          loop
          preload="none"
          onError={() => setAudioError(true)}
        />
      )}

      {/* Floating Music Dock */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showEmbed && hasEmbed && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="glass-panel-strong w-80 overflow-hidden rounded-2xl p-3 shadow-2xl"
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-blossom-200">
                <span>Our Song Player</span>
                <button
                  type="button"
                  onClick={() => setShowEmbed(false)}
                  aria-label="Close music embed"
                  className="rounded-full p-1 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                title={`${music.songTitle} player`}
                src={music.embedUrl}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl border-0"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="glass-panel-strong flex items-center gap-2 rounded-full p-1.5 shadow-glow-purple">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blossom-500 to-lavender-500 text-white shadow-glow transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4" />
            )}
          </button>

          {/* Expandable Track Info */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label="Toggle music details"
            className="flex items-center gap-2 pr-2 text-left"
          >
            <div className="max-w-[130px] truncate">
              <p className="truncate text-xs font-semibold text-warmwhite">
                {music.songTitle}
              </p>
              <p className="truncate text-[10px] text-lavender-200/75">
                {isPlaying
                  ? audioError
                    ? 'Playing melody'
                    : music.artist
                  : 'Tap play for music'}
              </p>
            </div>

            {/* Animated equalizer bars */}
            <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
              {[0.5, 0.9, 0.65].map((scale, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    isPlaying && !isMuted
                      ? { scaleY: [0.3, 1, 0.4, 0.85, 0.3] }
                      : { scaleY: scale * 0.45 }
                  }
                  transition={
                    isPlaying && !isMuted
                      ? {
                          duration: 0.9 + idx * 0.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                      : undefined
                  }
                  className="h-full w-1 origin-bottom rounded-full bg-blossom-300"
                />
              ))}
            </div>
          </button>

          {isExpanded && (
            <div className="flex items-center gap-1 border-l border-white/15 pl-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                className="flex h-9 w-9 items-center justify-center rounded-full text-lavender-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              {hasEmbed && (
                <button
                  type="button"
                  onClick={() => setShowEmbed((prev) => !prev)}
                  aria-label="Open external music embed"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-lavender-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {!isExpanded && (
            <Music2 className="mr-2 hidden h-3.5 w-3.5 text-blossom-300 sm:block" />
          )}
        </div>
      </div>
    </>
  );
}
