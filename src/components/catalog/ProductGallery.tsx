"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@/components/icons/LuxuryIcons";
import { CoutureVideoPlayer } from "@/components/video/CoutureVideoPlayer";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  name: string;
  images: string[];
  videoUrl: string;
  posterImage: string;
}

export function ProductGallery({
  name,
  images,
  videoUrl,
  posterImage,
}: ProductGalleryProps) {
  const [activeMode, setActiveMode] = useState<"video" | number>(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Display */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-parchment">
        {activeMode === "video" ? (
          <CoutureVideoPlayer
            src={videoUrl}
            poster={posterImage}
            title={name}
            subtitle="Atelier Reel"
            autoPlayMuted
            aspectClassName="h-full w-full"
          />
        ) : (
          <Image
            src={images[activeMode] || images[0]}
            alt={`${name} view ${activeMode + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        )}
      </div>

      {/* Thumbnails + Video Toggle */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, idx) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveMode(idx)}
            aria-label={`View image ${idx + 1} of ${name}`}
            className={cn(
              "relative aspect-[3/4] overflow-hidden border transition-all cursor-pointer",
              activeMode === idx
                ? "border-burgundy ring-1 ring-burgundy"
                : "border-border-hairline opacity-75 hover:opacity-100"
            )}
          >
            <Image
              src={img}
              alt={`${name} thumbnail ${idx + 1}`}
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}

        <button
          type="button"
          onClick={() => setActiveMode("video")}
          aria-label={`Watch showcase video of ${name}`}
          className={cn(
            "relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden border bg-noir text-ivory transition-all cursor-pointer",
            activeMode === "video"
              ? "border-gold ring-1 ring-gold"
              : "border-border-hairline opacity-85 hover:opacity-100"
          )}
        >
          <Image
            src={posterImage}
            alt={`${name} video preview`}
            fill
            sizes="120px"
            className="object-cover opacity-45"
          />
          <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/60 bg-noir/60">
            <PlayIcon className="ml-0.5 h-3.5 w-3.5 text-ivory" />
          </span>
          <span className="relative z-10 mt-1.5 text-[9px] uppercase tracking-[0.2em] text-gold-light">
            Video
          </span>
        </button>
      </div>
    </div>
  );
}
