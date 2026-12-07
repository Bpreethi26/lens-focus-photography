import Link from "next/link";
import {
  STUDIO_INFO,
  HERO_IMAGE,
  HOME_SIGNATURE_IMAGE,
} from "@/data/studioData";

const PORTFOLIO_CATEGORIES = [
  {
    number: "01",
    title: "Weddings & Pre-Weddings",
    subtitle: "Candid storytelling, rituals & couple narratives",
  },
  {
    number: "02",
    title: "Editorial Portraits",
    subtitle: "Studio lighting, maternity, family & individual sessions",
  },
  {
    number: "03",
    title: "Celebrations & Events",
    subtitle: "Engagements, milestone birthdays & live gatherings",
  },
  {
    number: "04",
    title: "Commercial & Brand",
    subtitle: "Product showcases, lookbooks & business campaigns",
  },
];

const SERVICES_PREVIEW = [
  {
    number: "01",
    title: "Weddings & Pre-Weddings",
    description:
      "Intimate candid moments, sacred traditions, and cinematic couple narratives preserved with natural emotion.",
  },
  {
    number: "02",
    title: "Editorial Portraits",
    description:
      "Sculpted studio lighting and golden-hour outdoor sessions for individuals, maternity, and families.",
  },
  {
    number: "03",
    title: "Celebrations & Events",
    description:
      "Engagements, milestone birthdays, and live cultural gatherings documented with unobtrusive grace.",
  },
  {
    number: "04",
    title: "Commercial & Brand",
    description:
      "Refined product imagery, fashion lookbooks, and visual campaigns designed to elevate modern brands.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#070707] text-[#F5F5F0]">
      {/* 1. Photo #1: Full-Screen Hero Banner */}
      <section className="relative h-[92vh] min-h-[640px] flex items-center justify-center overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt={STUDIO_INFO.name}
          className="absolute inset-0 w-full h-full object-cover opacity-45 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/60 via-[#070707]/40 to-[#070707]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070707_100%)] opacity-80" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-[#C9A86A]/70" />
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.38em]">
              Est. {STUDIO_INFO.established} • Fine Art & Commercial Studio
            </p>
            <span className="h-[1px] w-8 bg-[#C9A86A]/70" />
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight leading-[1.05] mb-6">
            {STUDIO_INFO.name}
          </h1>

          <p className="font-editorial italic text-2xl sm:text-3xl text-neutral-200 font-light tracking-wide mb-12">
            “{STUDIO_INFO.tagline}”
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-10 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition duration-300"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-4 bg-black/40 backdrop-blur-sm border border-white/25 hover:border-[#C9A86A] text-white hover:text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em] transition duration-300"
            >
              Reserve a Date
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[9px] uppercase tracking-[0.35em] text-neutral-400">
            Scroll
          </span>
          <span className="w-[1px] h-8 bg-gradient-to-b from-[#C9A86A] to-transparent" />
        </div>
      </section>

      {/* 2. Studio Manifesto Strip */}
      <section className="border-y border-white/[0.07] bg-[#0A0A0A] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-editorial text-2xl sm:text-4xl font-light leading-relaxed text-neutral-200">
            We believe photographs are more than images—they are{" "}
            <span className="italic text-[#C9A86A]">heirlooms of emotion</span>,
            crafted with intentional light, quiet observation, and timeless color.
          </p>
        </div>
      </section>

      {/* 3. Photo #2: Single Signature Showcase + Clean Category Index */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Single Signature Frame */}
          <div className="lg:col-span-5">
            <div className="p-3 border border-white/15 bg-[#0C0C0C]">
              <img
                src={HOME_SIGNATURE_IMAGE}
                alt="Lens Focus Signature Work"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-neutral-400">
              <span>Signature Frame</span>
              <Link
                href="/portfolio"
                className="text-[#C9A86A] hover:underline"
              >
                Open Gallery →
              </Link>
            </div>
          </div>

          {/* Right: Clean Typographic Genre Index (No Extra Photo Cards) */}
          <div className="lg:col-span-7">
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.32em] mb-3">
              Curated Archive
            </p>
            <h2 className="text-4xl sm:text-5xl font-light mb-10">
              Selected Works
            </h2>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PORTFOLIO_CATEGORIES.map((item) => (
                <Link
                  key={item.number}
                  href="/portfolio"
                  className="group py-6 flex items-center justify-between gap-4 hover:pl-3 transition-all duration-300"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="text-xs font-mono text-[#C9A86A]">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-white group-hover:text-[#C9A86A] transition">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-neutral-500 group-hover:text-[#C9A86A] transition">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/portfolio"
                className="inline-block px-9 py-4 border border-[#C9A86A] text-[#C9A86A] hover:bg-[#C9A86A] hover:text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition duration-300"
              >
                Explore Full Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bespoke Expertise */}
      <section className="bg-[#0B0B0B] border-y border-white/[0.07] py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.32em] mb-3">
                What We Do
              </p>
              <h2 className="text-4xl sm:text-5xl font-light">
                Tailored Photography Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-[11px] uppercase tracking-[0.25em] text-neutral-300 hover:text-[#C9A86A] transition"
            >
              View Packages & Process →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.08]">
            {SERVICES_PREVIEW.map((service) => (
              <div
                key={service.number}
                className="p-8 sm:p-10 border-r border-b border-white/[0.08] bg-[#070707] hover:bg-[#0E0E0E] transition duration-500 group"
              >
                <span className="text-[#C9A86A] text-xs font-mono tracking-widest">
                  {service.number}
                </span>
                <h3 className="font-editorial text-2xl text-white mt-4 mb-3 group-hover:text-[#C9A86A] transition">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Luxury Booking Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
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
            Whether it is an intimate portrait session or a multi-day celebration, reach out to check availability and custom packages.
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
              className="w-full sm:w-auto px-10 py-4 border border-white/20 hover:border-[#C9A86A] text-neutral-200 hover:text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em] transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}