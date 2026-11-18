"use client";

import { PauseIcon, PlayIcon, SpeakerSimpleHighIcon, SpeakerSimpleSlashIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

export function ArticleAudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    if (audio.error) setPlaybackFailed(true);
    return () => audio.pause();
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setPlaybackFailed(false);
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setPlaybackFailed(true);
    }
  }

  const position = duration > 0 ? Math.min(elapsed, duration) : 0;
  const progress = duration > 0 ? position / duration : 0;

  return (
    <div className="article-post__listen" role="group" aria-label="Listen to this article">
      <audio
        hidden
        ref={audioRef}
        src={src}
        preload="metadata"
        onDurationChange={({ currentTarget }) => {
          setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
        }}
        onTimeUpdate={({ currentTarget }) => setElapsed(currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onError={() => {
          setPlaying(false);
          setPlaybackFailed(true);
        }}
      />

      <button
        type="button"
        className="article-post__listen-play"
        aria-label={playing ? "Pause article audio" : "Play article audio"}
        onClick={togglePlayback}
      >
        {playing ? <PauseIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}
      </button>

      <div className="article-post__listen-track">
        <p>Listen to this article</p>
        <div className="article-post__listen-timeline">
          <input
            className="article-post__listen-seek"
            type="range"
            aria-label="Playback position"
            aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`}
            min={0}
            max={duration || 1}
            step="any"
            value={position}
            disabled={!duration}
            style={{ "--audio-progress": `${progress * 100}%` } as CSSProperties}
            onChange={(event) => {
              const audio = audioRef.current;
              if (!audio) return;
              audio.currentTime = Number(event.currentTarget.value);
              setElapsed(audio.currentTime);
            }}
          />
          <span aria-hidden="true">
            {formatTime(position)} / {duration ? formatTime(duration) : "--:--"}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="article-post__listen-volume"
        aria-label={muted ? "Unmute article audio" : "Mute article audio"}
        onClick={() => {
          const audio = audioRef.current;
          if (audio) audio.muted = !audio.muted;
        }}
      >
        {muted ? <SpeakerSimpleSlashIcon aria-hidden /> : <SpeakerSimpleHighIcon aria-hidden />}
      </button>

      {playbackFailed && (
        <p className="article-post__listen-error" role="status">
          Audio couldn’t play. <a href={src}>Open the recording</a>.
        </p>
      )}
    </div>
  );
}
