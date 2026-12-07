"use client";

import { useState } from "react";
import Link from "next/link";
import { HOME_SIGNATURE_IMAGE } from "@/data/studioData";

const SHOWCASE_ITEMS = [
  {
    number: "01",
    title: "Weddings & Pre-Weddings",
    subtitle: "Candid storytelling, sacred rituals & couple narratives",
    preview: "/images/wedding-1.jpg",
  },
  {
    number: "02",
    title: "Cinematic Wedding Films",
    subtitle: "4K highlight teasers, full-length films & aerial coverage",
    preview: "/images/wedding-2.jpg",
  },
  {
    number: "03",
    title: "Editorial Portraits",
    subtitle: "Sculpted studio lighting, maternity, family & individual sessions",
    preview: HOME_SIGNATURE_IMAGE,
  },
  {
    number: "04",
    title: "Celebrations & Events",
    subtitle: "Engagements, milestone birthdays & live cultural gatherings",
    preview: "/images/event-1.jpg",
  },
  {
    number: "05",
    title: "Commercial & Brand Media",
    subtitle: "Product photography, promo films & social media reels",
    preview: "/images/commercial-1.jpg",
  },
];

export default function InteractiveShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const currentItem = SHOWCASE_ITEMS[activeIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      {/* Left: Single Dynamic Showcase Frame */}
      <div className="lg:col-span-5">
        <div className="relative p-3 border border-white/15 bg-[#0B0B0B] group overflow-hidden">
          <div className="relative h-[540px] w-full overflow-hidden bg-black">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <img
                key={item.number}
                src={item.preview}
                alt={item.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  activeIndex === idx
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105 pointer-events-none"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C9A86A]">
                  {currentItem.number} — Preview
                </p>
                <p className="font-editorial text-2xl text-white mt-0.5">
                  {currentItem.title}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-neutral-400">
          <span>Hover categories to preview</span>
          <Link href="/portfolio" className="text-[#C9A86A] hover:underline">
            Full Archive →
          </Link>
        </div>
      </div>

      {/* Right: Interactive Typographic Index */}
      <div className="lg:col-span-7">
        <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-3">
          Photography & Cinema
        </p>
        <h2 className="text-4xl sm:text-5xl font-light mb-8">
          Selected Works
        </h2>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <Link
                key={item.number}
                href="/portfolio"
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group py-5 flex items-center justify-between gap-4 transition-all duration-300 ${
                  isSelected ? "pl-4 bg-white/[0.02]" : "hover:pl-4"
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`text-xs font-mono transition ${
                      isSelected ? "text-[#C9A86A]" : "text-neutral-500"
                    }`}
                  >
                    {item.number}
                  </span>
                  <div>
                    <h3
                      className={`font-editorial text-2xl sm:text-3xl transition ${
                        isSelected
                          ? "text-[#C9A86A]"
                          : "text-white group-hover:text-[#C9A86A]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm transition-transform duration-300 ${
                    isSelected
                      ? "text-[#C9A86A] translate-x-1"
                      : "text-neutral-600 group-hover:text-[#C9A86A]"
                  }`}
                >
                  →
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/portfolio"
            className="btn-sweep inline-block px-9 py-4 border border-[#C9A86A] text-[#C9A86A] hover:text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition duration-300"
          >
            Explore Full Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}