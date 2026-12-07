import Link from "next/link";
import { STUDIO_INFO, HERO_IMAGE } from "@/data/studioData";
import Reveal from "@/components/Reveal";
import InteractiveShowcase from "@/components/InteractiveShowcase";

const MARQUEE_WORDS = [
  "Weddings & Pre-Weddings",
  "Cinematic Wedding Films",
  "Editorial Portraits",
  "Event Aftermovies & Reels",
  "Commercial & Brand Media",
  "4K Aerial & Gimbal Cinema",
];

const SERVICES_PREVIEW = [
  {
    number: "01",
    title: "Weddings & Pre-Weddings",
    description:
      "Intimate candid moments, sacred traditions, and cinematic couple photography preserved with natural emotion.",
  },
  {
    number: "02",
    title: "Cinematic Wedding Films",
    description:
      "Story-driven 4K wedding teasers, full traditional documentary edits, and stabilized gimbal & drone visuals.",
  },
  {
    number: "03",
    title: "Editorial Portraits",
    description:
      "Sculpted studio lighting and golden-hour outdoor sessions for individuals, maternity, and families.",
  },
  {
    number: "04",
    title: "Celebrations & Events",
    description:
      "Engagements, milestone birthdays, and live cultural gatherings documented with unobtrusive grace.",
  },
  {
    number: "05",
    title: "Event Reels & Aftermovies",
    description:
      "High-energy highlight films, stage coverage, and vertical social reels edited with clean sound design.",
  },
  {
    number: "06",
    title: "Commercial & Brand Media",
    description:
      "Refined product photography, promo videos, and lookbooks designed to elevate modern brands.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#060606] text-[#F5F5F0]">
      {/* 1. Cinematic Full-Screen Hero */}
      <section className="relative h-[92vh] min-h-[650px] flex items-center justify-center overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt={STUDIO_INFO.name}
          className="absolute inset-0 w-full h-full object-cover opacity-45 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/70 via-[#060606]/35 to-[#060606]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#060606_100%)] opacity-85" />

        {/* Ambient Gold Light Aura */}
        <div className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[#C9A86A]/10 blur-[120px] animate-ambient" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="animate-hero-1 inline-flex items-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-[#C9A86A]/70" />
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.38em]">
              Est. {STUDIO_INFO.established} • Photography & Cinema Studio
            </p>
            <span className="h-[1px] w-8 bg-[#C9A86A]/70" />
          </div>

          <h1 className="animate-hero-2 text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight leading-[1.05] mb-6">
            {STUDIO_INFO.name}
          </h1>

          <p className="animate-hero-3 font-editorial italic text-2xl sm:text-3xl text-neutral-200 font-light tracking-wide mb-12">
            “{STUDIO_INFO.tagline}”
          </p>

          <div className="animate-hero-4 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-10 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition duration-300"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="btn-sweep w-full sm:w-auto px-10 py-4 bg-black/40 backdrop-blur-sm border border-white/25 hover:border-[#C9A86A] text-white hover:text-black text-[11px] font-medium uppercase tracking-[0.25em] transition duration-300"
            >
              Reserve a Date
            </Link>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70">
          <span className="text-[9px] uppercase tracking-[0.35em] text-neutral-400">
            Scroll
          </span>
          <span className="w-[1px] h-9 bg-gradient-to-b from-[#C9A86A] to-transparent animate-pulse" />
        </div>
      </section>

      {/* 2. Infinite Scrolling Editorial Marquee */}
      <div className="border-y border-white/[0.08] bg-[#0A0A0A] py-4 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="text-[11px] uppercase tracking-[0.35em] text-neutral-300">
                {word}
              </span>
              <span className="text-[#C9A86A] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Studio Manifesto */}
      <section className="py-24 border-b border-white/[0.06]">
        <Reveal className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-editorial text-2xl sm:text-4xl font-light leading-relaxed text-neutral-200">
            We believe photographs and films are more than visuals—they are{" "}
            <span className="italic text-[#C9A86A]">heirlooms of emotion</span>,
            crafted with intentional light, fluid motion, and timeless color.
          </p>
        </Reveal>
      </section>

      {/* 4. Interactive Curated Showcase (Single Dynamic Photo Frame) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <Reveal>
          <InteractiveShowcase />
        </Reveal>
      </section>

      {/* 5. Bespoke Photography & Videography Grid */}
      <section className="bg-[#0A0A0A] border-y border-white/[0.07] py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.32em] mb-3">
                Photography & Videography
              </p>
              <h2 className="text-4xl sm:text-5xl font-light">
                Tailored Visual Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-[11px] uppercase tracking-[0.25em] text-neutral-300 hover:text-[#C9A86A] transition"
            >
              View Packages & Process →
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.08]">
            {SERVICES_PREVIEW.map((service, idx) => (
              <Reveal
                key={service.number}
                delay={idx * 90}
                className="relative p-8 sm:p-10 border-r border-b border-white/[0.08] bg-[#060606] hover:bg-[#0D0D0D] transition duration-500 group overflow-hidden"
              >
                <span className="absolute top-0 left-0 w-full h-[2px] bg-[#C9A86A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <span className="text-[#C9A86A] text-xs font-mono tracking-widest">
                  {service.number}
                </span>
                <h3 className="font-editorial text-2xl text-white mt-4 mb-3 group-hover:text-[#C9A86A] transition">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {service.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Luxury Booking Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#C9A86A]/10 blur-[130px]" />
        <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-4">
            Now Booking 2026 & 2027
          </p>
          <h2 className="text-4xl sm:text-6xl font-light leading-tight mb-6">
            Let’s Create Something{" "}
            <span className="font-editorial italic text-[#C9A86A]">
              Unforgettable
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-12 text-sm sm:text-base font-light leading-relaxed">
            Whether you need full wedding photography and cinema, portraits, or commercial visuals, reach out to check availability and custom packages.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition"
            >
              Inquire Now
            </Link>
            <a
              href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sweep w-full sm:w-auto px-10 py-4 border border-white/20 hover:border-[#C9A86A] text-neutral-200 hover:text-black text-[11px] font-medium uppercase tracking-[0.25em] transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}