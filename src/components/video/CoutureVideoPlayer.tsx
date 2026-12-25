"use client";

import { useRef, useState } from "react";
import {
  PauseIcon,
  PlayIcon,
  VolumeActiveIcon,
  VolumeMutedIcon,
} from "@/components/icons/LuxuryIcons";
import { cn } from "@/lib/utils";

interface CoutureVideoPlayerProps {
  src: string;
  poster: string;
  title?: string;
  subtitle?: string;
  autoPlayMuted?: boolean;
  className?: string;
  aspectClassName?: string;
}

export function CoutureVideoPlayer({
  src,
  poster,
  title,
  subtitle,
  autoPlayMuted = false,
  className,
  aspectClassName = "aspect-[9/16]",
}: CoutureVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlayMuted);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden bg-noir text-ivory",
        aspectClassName,
        className
      )}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        muted={isMuted}
        autoPlay={autoPlayMuted}
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={togglePlay}
        className="h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />

      {/* Subtle editorial gradient at bottom for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/80 via-transparent to-noir/20" />

      {/* Top right audio toggle */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-noir/50 text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-noir/80"
      >
        {isMuted ? (
          <VolumeMutedIcon className="h-4 w-4" />
        ) : (
          <VolumeActiveIcon className="h-4 w-4" />
        )}
      </button>

      {/* Center play button when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title || "showcase video"}`}
          className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/50 bg-noir/55 text-ivory backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold hover:bg-burgundy/90"
        >
          <PlayIcon className="ml-0.5 h-5 w-5" />
        </button>
      )}

      {/* Bottom bar with title and play/pause */}
      <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          {subtitle && (
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">
              {subtitle}
            </p>
          )}
          {title && (
            <p className="mt-0.5 truncate font-serif text-lg text-ivory">
              {title}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/30 bg-noir/50 text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-noir/80"
        >
          {isPlaying ? (
            <PauseIcon className="h-3.5 w-3.5" />
          ) : (
            <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
