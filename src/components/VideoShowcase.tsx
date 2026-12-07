"use client";

import { useState } from "react";
import { VIDEO_SAMPLES } from "@/data/studioData";

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function VideoShowcase() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  if (VIDEO_SAMPLES.length === 0) return null;

  return (
    <section className="mt-28 pt-24 border-t border-white/[0.08]">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-3">
            Motion & Cinematography
          </p>
          <h2 className="text-4xl sm:text-5xl font-light">
            Cinematic Films & Reels
          </h2>
        </div>
        <p className="text-neutral-400 text-sm font-light max-w-md">
          Select any film below to watch highlights from our wedding productions, couple stories, and commercial shoots.
        </p>
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VIDEO_SAMPLES.map((video) => {
          const isPlaying = playingId === video.id;
          const youtubeId = getYouTubeId(video.videoUrl);

          return (
            <div
              key={video.id}
              className="group bg-[#0B0B0B] border border-white/[0.08] hover:border-[#C9A86A]/50 transition duration-500 overflow-hidden"
            >
              {/* 16:9 Cinema Frame */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                {isPlaying ? (
                  youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <video
                      src={video.videoUrl}
                      poster={video.poster}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    aria-label={`Play ${video.title}`}
                    className="relative w-full h-full block text-left cursor-pointer"
                  >
                    <img
                      src={video.poster}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Duration Badge */}
                    <span className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-white/90 bg-black/70 backdrop-blur-md px-3 py-1 border border-white/15">
                      {video.duration}
                    </span>

                    {/* Center Gold Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-black/65 backdrop-blur-md border border-[#C9A86A] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C9A86A]">
                        <span className="text-[#C9A86A] group-hover:text-black text-lg ml-1 transition-colors">
                          ▶
                        </span>
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Video Caption Bar */}
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C9A86A]">
                    {video.category}
                  </span>
                  <h3 className="font-editorial text-2xl text-white mt-1 group-hover:text-[#C9A86A] transition">
                    {video.title}
                  </h3>
                </div>
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 hover:text-[#C9A86A] border border-white/15 px-3.5 py-2 transition shrink-0"
                  >
                    Watch Film
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}