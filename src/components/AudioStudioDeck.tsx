import { useEffect, useRef, useState } from 'react';
import { AudioWaveform, Pause, Play } from 'lucide-react';
import type { AudioTrack } from '../data/studioData';
import { audioEngine } from '../utils/audioEngine';

interface AudioStudioDeckProps {
  title: string;
  subtitle: string;
  badgeText: string;
  badgeIsMono?: boolean;
  tracks: AudioTrack[];
  variant?: 'home' | 'portfolio';
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function AudioStudioDeck({
  title,
  subtitle,
  badgeText,
  badgeIsMono = false,
  tracks,
  variant = 'home',
}: AudioStudioDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [elapsedMap, setElapsedMap] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!playingId) return;
    const activeTrack = tracks.find((t) => t.id === playingId);
    if (!activeTrack) return;

    const timer = window.setInterval(() => {
      setElapsedMap((prev) => {
        const next = (prev[playingId] ?? 0) + 1;
        if (next >= activeTrack.durationSeconds) {
          audioEngine.stop();
          setPlayingId(null);
          return { ...prev, [playingId]: 0 };
        }
        return { ...prev, [playingId]: next };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [playingId, tracks]);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  // Stop playback if active track gets filtered out
  useEffect(() => {
    if (playingId && !tracks.some((t) => t.id === playingId)) {
      audioEngine.stop();
      setPlayingId(null);
    }
  }, [tracks, playingId]);

  // Keep the deck and its cards visible throughout playback. Reveal animations
  // are one-shot; explicitly preserve their settled state during audio updates.
  useEffect(() => {
    if (!playingId || !deckRef.current) return;
    deckRef.current.classList.add('is-revealed');
    deckRef.current
      .querySelectorAll('.reveal-up, .reveal-scale, .reveal-blur, .reveal-mask, .reveal-left, .reveal-right')
      .forEach((element) => element.classList.add('is-revealed'));
  }, [playingId]);

  const handleToggle = (track: AudioTrack) => {
    if (playingId === track.id) {
      audioEngine.stop();
      setPlayingId(null);
    } else {
      audioEngine.start(track.synthMode);
      setPlayingId(track.id);
    }
  };

  if (tracks.length === 0) return null;

  return (
    <div
      ref={deckRef}
      id="audio-studio"
      className="reveal-scale rounded-xl bg-studio-dark text-on-studio-dark p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
              variant === 'portfolio'
                ? 'bg-dark-primary text-dark-on-primary'
                : 'bg-light-primary text-light-on-primary border border-dark-outline-variant/60'
            }`}
          >
            <AudioWaveform className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-headline text-headline-md text-on-studio-dark">{title}</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">{subtitle}</p>
          </div>
        </div>
        <span
          dir={badgeIsMono ? 'ltr' : undefined}
          className={`px-gutter-md py-gutter-xs rounded-full w-fit shrink-0 whitespace-nowrap ${
            badgeIsMono
              ? 'bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-tertiary'
              : 'bg-light-tertiary text-light-on-tertiary font-label text-label-sm border border-dark-outline-variant/40'
          }`}
        >
          {badgeText}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        {tracks.map((track, idx) => {
          const isPlaying = playingId === track.id;
          const elapsed = elapsedMap[track.id] ?? 0;
          const progress = Math.min(100, (elapsed / track.durationSeconds) * 100);
          return (
            <article
              key={track.id}
              className={`reveal-up delay-${(idx % 3) + 1} flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant transition-transform duration-300 hover:-translate-y-1 ${
                isPlaying ? 'is-playing ring-1 ring-dark-tertiary/50' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div className="min-w-0">
                  <span className="font-label text-label-sm text-dark-tertiary block">
                    {track.label}
                  </span>
                  <h4 className="font-title text-title-lg text-on-studio-dark mt-1">
                    {track.title}
                  </h4>
                </div>
                <span
                  className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums shrink-0"
                  dir="ltr"
                >
                  {isPlaying ? formatSeconds(elapsed) : track.duration}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-gutter-sm">
                <div className="flex items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => handleToggle(track)}
                    aria-label={isPlaying ? `توقف ${track.title}` : `پخش ${track.title}`}
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-tertiary ${
                      variant === 'portfolio'
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'bg-light-primary text-light-on-primary border border-dark-outline-variant/60'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="w-5 h-5 fill-current -mr-0.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex-1 flex items-end gap-1.5 h-8 px-gutter-sm" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5].map((barIdx) => {
                      const isAccent = (idx + barIdx) % 2 === 1;
                      return (
                        <span
                          key={barIdx}
                          className={`eq-bar w-1.5 h-full rounded-full ${
                            isAccent ? 'bg-dark-tertiary' : 'bg-dark-outline-variant'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span className="font-label text-label-sm text-dark-on-surface-variant whitespace-nowrap shrink-0">
                    {isPlaying ? 'در حال پخش...' : 'آماده پخش'}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1 rounded-full bg-dark-surface-container-highest overflow-hidden">
                  <div
                    className="h-full bg-dark-tertiary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
