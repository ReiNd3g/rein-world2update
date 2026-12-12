import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { worlds } from '@/data/content';
import musicTracks from 'virtual:music-tracks';
import WorldSection from '../WorldSection';
import { useReducedMotion } from '@/hooks/useScroll';

type MusicTrack = (typeof musicTracks)[number];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

export default function WorldMusic() {
  const tracks = musicTracks
    .filter((track) => track.audioPath)
    .slice()
    .sort((first, second) => first.order - second.order);
  const [activeSlug, setActiveSlug] = useState(tracks[0]?.slug ?? '');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [playbackError, setPlaybackError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingAutoPlayRef = useRef(false);
  const world = worlds[4];
  const reducedMotion = useReducedMotion();
  const activeTrack = tracks.find((track) => track.slug === activeSlug) ?? tracks[0];
  const activeTrackIsJapanese = activeTrack ? /[\u3040-\u30ff\u3400-\u9fff]/.test(activeTrack.title) : false;
  const activeIndex = activeTrack ? tracks.findIndex((track) => track.slug === activeTrack.slug) : -1;
  const openSlots = Math.max(0, 5 - tracks.length);
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const startPlayback = (audio: HTMLAudioElement) => {
    pendingAutoPlayRef.current = false;
    setPlaybackError('');
    void audio.play().catch(() => {
      setPlaying(false);
      setPlaybackError('This MP3 could not be played. Check that its file is present in public/audio/music.');
    });
  };

  const playAudio = () => {
    const audio = audioRef.current;
    if (!audio || !activeTrack) return;
    setPlaybackError('');
    if (audio.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
      pendingAutoPlayRef.current = true;
      return;
    }
    startPlayback(audio);
  };

  const selectTrack = (track: MusicTrack, autoplay = false) => {
    const audio = audioRef.current;
    if (!audio || !track.audioPath) return;

    if (track.slug !== activeTrack?.slug) {
      audio.pause();
      audio.currentTime = 0;
      audio.src = track.audioPath;
      pendingAutoPlayRef.current = autoplay;
      audio.load();
      setActiveSlug(track.slug);
      setCurrentTime(0);
      setDuration(0);
      setPlaybackError('');
      return;
    }

    setPlaybackError('');
    if (autoplay) playAudio();
  };

  const stepTrack = (direction: -1 | 1) => {
    if (!tracks.length) return;
    const nextIndex = (activeIndex + direction + tracks.length) % tracks.length;
    selectTrack(tracks[nextIndex], true);
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || !activeTrack) return;
    if (audio.paused) playAudio();
    else {
      pendingAutoPlayRef.current = false;
      audio.pause();
    }
  };

  const togglePlaylistTrack = (track: MusicTrack) => {
    const audio = audioRef.current;
    if (track.slug === activeTrack?.slug && audio && !audio.paused) audio.pause();
    else selectTrack(track, true);
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  };

  return (
    <WorldSection world={world} variant="music">
      <div className="music-lab" style={{ '--music-accent': world.accent } as CSSProperties}>
        <div className="music-lab-intro">
          <div>
            <span className="music-lab-kicker">Original catalog / Artist-led</span>
            <h3>Written from the inside.<br /><span>Made to be heard.</span></h3>
            <p>Original lyrics and song concepts, carried into sound with AI-assisted production.</p>
          </div>
          <div className="music-catalog-count" aria-label={`${tracks.length} playable tracks and ${openSlots} open playlist slots`}>
            <strong>{String(tracks.length).padStart(2, '0')}</strong>
            <span>Playable</span>
            <i aria-hidden="true">/</i>
            <span>{String(openSlots).padStart(2, '0')} open slots</span>
          </div>
        </div>

        <div className="music-studio-layout">
          <section className="music-player-panel" aria-label="Audio player">
            {activeTrack ? (
              <>
                <div className={`music-cover ${playing && !reducedMotion ? 'is-spinning' : ''}`}>
                  {activeTrack.coverImage ? (
                    <img
                      className="music-cover-image"
                      src={activeTrack.coverImage}
                      alt={`${activeTrack.title} cover art`}
                      style={{ objectPosition: activeTrack.slug === 'suicidal-love-v1' ? '34% center' : 'center' }}
                    />
                  ) : (
                    <div className="music-cover-fallback" aria-hidden="true">REIN</div>
                  )}
                </div>

                <div className="music-track-now">
                  <div className="music-track-now-copy">
                    <span>SELECTED TRACK / {String(activeTrack.order).padStart(2, '0')}</span>
                    <h4 lang={activeTrackIsJapanese ? 'ja' : undefined} className={activeTrackIsJapanese ? 'music-title-japanese' : undefined}>{activeTrack.title}</h4>
                    <p>Rein · {activeTrack.credits || 'Original lyrics and concept · AI-assisted production'}</p>
                  </div>
                  <div className="music-progress-control">
                    <input
                      type="range"
                      min={0}
                      max={Math.max(duration, 1)}
                      step={0.1}
                      value={Math.min(currentTime, duration || 0)}
                      disabled={!duration}
                      onChange={(event) => seek(Number(event.currentTarget.value))}
                      aria-label={`Seek through ${activeTrack.title}`}
                      aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                      style={{ '--music-progress': `${progress}%` } as CSSProperties}
                    />
                    <div className="music-time-row"><span>{formatTime(currentTime)}</span><span>{duration ? formatTime(duration) : '—:—'}</span></div>
                  </div>

                  <div className="music-transport-row">
                    <button type="button" onClick={() => stepTrack(-1)} disabled={tracks.length < 2} aria-label="Play previous track">
                      <SkipBack size={18} fill="currentColor" />
                    </button>
                    <button type="button" className="music-play-button" onClick={togglePlayback} aria-label={playing ? 'Pause current track' : 'Play current track'}>
                      {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
                    </button>
                    <button type="button" onClick={() => stepTrack(1)} disabled={tracks.length < 2} aria-label="Play next track">
                      <SkipForward size={18} fill="currentColor" />
                    </button>
                    <label className="music-volume-control">
                      <Volume2 size={16} aria-hidden="true" />
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={volume}
                        onChange={(event) => handleVolumeChange(Number(event.currentTarget.value))}
                        aria-label="Volume"
                        style={{ '--music-progress': `${volume * 100}%` } as CSSProperties}
                      />
                    </label>
                  </div>
                  {playbackError && <p className="music-playback-error" role="alert">{playbackError}</p>}
                </div>
              </>
            ) : (
              <div className="music-empty-player">Add a published track with an MP3 path to start listening.</div>
            )}
            <audio
              ref={audioRef}
              src={activeTrack?.audioPath}
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onCanPlay={(event) => {
                if (pendingAutoPlayRef.current) startPlayback(event.currentTarget);
              }}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
              onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
              onEnded={() => stepTrack(1)}
              onError={() => {
                pendingAutoPlayRef.current = false;
                setPlaying(false);
                setPlaybackError('This MP3 could not be loaded. Confirm its path in the music track entry.');
              }}
              hidden
            />
          </section>

          <section className="music-playlist" aria-label="Your original songs">
            <div className="music-playlist-heading">
              <div>
                <span>REIN / TRACKLIST</span>
                <h4>My Originals</h4>
              </div>
              <span className="music-ready-count">{tracks.length} READY</span>
            </div>
            <div className="music-track-list">
              {tracks.map((track) => {
                const isActive = activeTrack?.slug === track.slug;
                const trackIsJapanese = /[\u3040-\u30ff\u3400-\u9fff]/.test(track.title);
                return (
                  <button
                    key={track.slug}
                    type="button"
                    className={`music-track-row ${isActive ? 'is-active' : ''}`}
                    onClick={() => togglePlaylistTrack(track)}
                    aria-label={`${isActive && playing ? 'Pause' : 'Play'} ${track.title}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className="music-track-number">{String(track.order).padStart(2, '0')}</span>
                    <span className="music-track-art" aria-hidden="true">
                      {track.coverImage && <img src={track.coverImage} alt="" loading="lazy" />}
                    </span>
                    <span className="music-track-details">
                      <strong lang={trackIsJapanese ? 'ja' : undefined} className={trackIsJapanese ? 'music-title-japanese' : undefined}>{track.title}</strong>
                      <span>{track.credits || 'Original lyrics / AI-assisted production'}</span>
                    </span>
                    <span className="music-track-duration">
                      {isActive && playing ? <span className="music-equalizer" aria-label="Playing"><i /><i /><i /><i /></span> : isActive && duration ? formatTime(duration) : 'MP3'}
                    </span>
                    <span className="music-track-action" aria-hidden="true">
                      {isActive && playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                    </span>
                  </button>
                );
              })}
              {Array.from({ length: openSlots }, (_, index) => {
                const order = tracks.length + index + 1;
                return (
                  <div className="music-track-slot" key={`open-slot-${order}`}>
                    <span className="music-track-number">{String(order).padStart(2, '0')}</span>
                    <span className="music-slot-plus" aria-hidden="true">+</span>
                    <span className="music-track-details">
                      <strong>Next original</strong>
                      <span>Add an MP3 when it&apos;s ready</span>
                    </span>
                    <span className="music-slot-label">OPEN SLOT</span>
                  </div>
                );
              })}
            </div>
            <div className="music-playlist-footer">
              <span>ORIGINAL LYRICS + SONG CONCEPTS</span>
              <span>AI-ASSISTED PRODUCTION</span>
            </div>
          </section>
        </div>

        <p className="music-lab-note">Songs in Japanese, Korean, English, Vietnamese, and more — I&apos;m always experimenting with new languages.</p>
      </div>
    </WorldSection>
  );
}
