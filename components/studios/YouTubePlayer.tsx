"use client";

import { useState } from "react";
import type { StudioVideo } from "@/lib/studios";

interface YouTubePlayerProps {
  video: StudioVideo;
  playlistId?: string;
}

export function YouTubePlayer({ video, playlistId }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const parameters = new URLSearchParams({
    autoplay: "1",
    playsinline: "1",
    rel: "0",
    ...(playlistId ? { listType: "playlist", list: playlistId } : {}),
  });

  return (
    <div className="studios-player">
      {playing ? (
        <iframe
          className="studios-player__frame"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?${parameters}`}
          title={playlistId ? `${video.title} — Flowst Studios playlist` : video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          ref={(frame) => { frame?.focus({ preventScroll: true }); }}
        />
      ) : (
        <button
          type="button"
          className="studios-play"
          aria-label={`Play ${video.title}`}
          onClick={() => setPlaying(true)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="studios-play__poster"
            src={video.thumbnailUrl}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            alt=""
          />
          <span className="studios-play__scrim" aria-hidden="true" />
          <span className="studios-play__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.5a.75.75 0 0 1 1.14-.64l10 6.5a.75.75 0 0 1 0 1.28l-10 6.5A.75.75 0 0 1 8 18.5z" /></svg>
          </span>
          <span className="studios-play__label" aria-hidden="true">Play the introduction<span>{video.duration}</span></span>
        </button>
      )}
    </div>
  );
}
