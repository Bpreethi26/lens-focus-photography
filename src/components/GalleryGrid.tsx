"use client";

import { useState } from "react";
import { PORTFOLIO_PHOTOS } from "@/data/studioData";

const CATEGORIES = ["All", "Weddings", "Portraits", "Events", "Commercial"] as const;

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === "All"
      ? PORTFOLIO_PHOTOS
      : PORTFOLIO_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  return (
    <div>
      {/* Minimalist Editorial Filter Bar */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16 border-b border-white/[0.08] pb-6">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.25em] transition duration-300 ${
                isActive
                  ? "bg-[#C9A86A] text-black font-semibold"
                  : "text-neutral-400 hover:text-white border border-transparent hover:border-white/15"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Museum-Style Masonry Gallery */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
        {filteredPhotos.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => setLightboxIndex(index)}
            onContextMenu={(e) => e.preventDefault()}
            className="break-inside-avoid group relative overflow-hidden cursor-pointer bg-[#0D0D0D] border border-white/[0.06] hover:border-[#C9A86A]/50 transition duration-500"
          >
            <img
              src={photo.src}
              alt={photo.title}
              loading="lazy"
              className="w-full h-auto object-cover transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-90"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C9A86A]">
                    {photo.category}
                  </span>
                  <h3 className="font-editorial text-white text-2xl font-normal mt-0.5">
                    {photo.title}
                  </h3>
                </div>
                <span className="text-xs text-white/70 border border-white/20 px-2.5 py-1">
                  Expand
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox with Prev / Next */}
      {activePhoto && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-neutral-400 hover:text-[#C9A86A] text-xs uppercase tracking-[0.25em] border border-white/15 px-4 py-2 transition"
          >
            Close ✕
          </button>

          {/* Previous Button */}
          {filteredPhotos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-4 sm:left-8 text-white/70 hover:text-[#C9A86A] border border-white/15 bg-black/60 px-4 py-3 text-sm transition"
              aria-label="Previous Photo"
            >
              ←
            </button>
          )}

          {/* Photo Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[88vh] flex flex-col items-center"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              onContextMenu={(e) => e.preventDefault()}
              className="max-h-[76vh] w-auto shadow-2xl border border-white/10"
            />
            <div className="mt-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A86A]">
                {activePhoto.category} • {lightboxIndex + 1} / {filteredPhotos.length}
              </p>
              <p className="font-editorial text-white text-2xl mt-1">
                {activePhoto.title}
              </p>
            </div>
          </div>

          {/* Next Button */}
          {filteredPhotos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-4 sm:right-8 text-white/70 hover:text-[#C9A86A] border border-white/15 bg-black/60 px-4 py-3 text-sm transition"
              aria-label="Next Photo"
            >
              →
            </button>
          )}
        </div>
      )}
    </div>
  );
}