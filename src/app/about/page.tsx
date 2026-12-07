import Link from "next/link";
import { STUDIO_INFO, ABOUT_IMAGE } from "@/data/studioData";

const STUDIO_VALUES = [
  {
    number: "01",
    title: "Quiet Observation",
    description:
      "We prioritize unscripted glances and genuine emotion over rigid, artificial posing.",
  },
  {
    number: "02",
    title: "Multi-Genre Mastery",
    description:
      "Equipped for multi-day weddings, sculpted studio lighting, live events, and commercial campaigns.",
  },
  {
    number: "03",
    title: "Archival Color Grading",
    description:
      "Every photograph is individually finished with rich, timeless tones built to endure decades.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#070707] text-[#F5F5F0] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28">
          {/* Editorial Framed Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="p-3 border border-white/15 bg-[#0C0C0C]">
              <img
                src={ABOUT_IMAGE}
                alt={STUDIO_INFO.name}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-neutral-400">
              <span>{STUDIO_INFO.name}</span>
              <span className="text-[#C9A86A]">Est. {STUDIO_INFO.established}</span>
            </div>
          </div>

          {/* Studio Story */}
          <div className="lg:col-span-7">
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-4">
              The Studio
            </p>
            <h1 className="text-5xl sm:text-6xl font-light mb-4">
              {STUDIO_INFO.name}
            </h1>
            <p className="font-editorial italic text-2xl text-[#C9A86A] mb-8">
              “{STUDIO_INFO.tagline}”
            </p>
            <div className="space-y-5 text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Founded in {STUDIO_INFO.established}, {STUDIO_INFO.name} was built on a clear philosophy: remarkable photography should preserve not merely how a moment looked, but the exact feeling of being there.
              </p>
              <p>
                Whether documenting an emotional wedding ritual, crafting an intimate studio portrait, covering a live celebration, or shooting commercial visuals for a growing brand, we bring patience, deliberate lighting, and artistic care to every frame.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap gap-5">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition"
              >
                Explore Portfolio
              </Link>
              <a
                href={STUDIO_INFO.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/20 hover:border-[#C9A86A] text-neutral-200 hover:text-[#C9A86A] text-[11px] font-medium uppercase tracking-[0.25em] transition"
              >
                Studio Location ↗
              </a>
            </div>
          </div>
        </div>

        {/* Studio Pillars */}
        <div className="mb-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.32em] mb-3">
              Philosophy
            </p>
            <h2 className="text-4xl font-light">Our Approach Behind the Lens</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.08]">
            {STUDIO_VALUES.map((value) => (
              <div
                key={value.title}
                className="p-10 bg-[#0B0B0B] border-r border-b border-white/[0.08]"
              >
                <span className="text-xs font-mono text-[#C9A86A]">
                  {value.number}
                </span>
                <h3 className="font-editorial text-2xl text-white mt-4 mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Instagram Strip */}
        <div className="bg-[#0C0C0C] border border-white/[0.08] p-10 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#C9A86A] text-[10px] uppercase tracking-[0.3em] mb-2">
              Visual Journal
            </p>
            <h3 className="font-editorial text-3xl font-light">
              Follow Recent Stories on Instagram
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={STUDIO_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 border border-white/20 hover:border-[#C9A86A] text-[11px] uppercase tracking-[0.22em] transition"
            >
              {STUDIO_INFO.instagramHandle} ↗
            </a>
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.22em] transition"
            >
              Book a Shoot
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}