import Link from "next/link";
import { STUDIO_INFO } from "@/data/studioData";

export default function Footer() {
  return (
    <>
      {/* Floating Quick-Chat WhatsApp Button */}
      <a
        href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0C0C0C]/90 backdrop-blur-md border border-[#C9A86A]/40 hover:border-[#C9A86A] text-xs uppercase tracking-[0.2em] text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 group"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="text-[10px] font-medium group-hover:text-[#C9A86A] transition">
          WhatsApp
        </span>
      </a>

      <footer className="bg-[#040404] border-t border-white/[0.08] text-neutral-400 mt-auto">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 space-y-5">
              <img
                src="/logo.jpg"
                alt={STUDIO_INFO.name}
                className="h-16 w-auto object-contain mix-blend-lighten"
              />
              <p className="font-editorial italic text-xl text-[#C9A86A]">
                “{STUDIO_INFO.tagline}”
              </p>
              <p className="text-sm text-neutral-400 max-w-sm leading-relaxed font-light">
                Fine-art photography, cinematic wedding films, editorial portraits, milestone celebrations, and commercial production crafted since {STUDIO_INFO.established}.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-white text-[11px] font-medium uppercase tracking-[0.28em] mb-6">
                Navigation
              </h4>
              <ul className="space-y-3 text-sm font-light">
                <li><Link href="/" className="hover:text-[#C9A86A] transition">Home</Link></li>
                <li><Link href="/portfolio" className="hover:text-[#C9A86A] transition">Portfolio</Link></li>
                <li><Link href="/services" className="hover:text-[#C9A86A] transition">Services</Link></li>
                <li><Link href="/about" className="hover:text-[#C9A86A] transition">About Studio</Link></li>
                <li><Link href="/contact" className="hover:text-[#C9A86A] transition">Inquire & Book</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-white text-[11px] font-medium uppercase tracking-[0.28em] mb-6">
                Studio Inquiries
              </h4>
              <ul className="space-y-3 text-sm font-light">
                <li>
                  <a href={`tel:+${STUDIO_INFO.phoneRaw}`} className="hover:text-[#C9A86A] transition">
                    {STUDIO_INFO.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-[#C9A86A] transition">
                    {STUDIO_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C9A86A] transition"
                  >
                    Instagram — {STUDIO_INFO.instagramHandle} ↗
                  </a>
                </li>
                <li className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.2em] text-[#C9A86A] hover:underline"
                  >
                    WhatsApp →
                  </a>
                  <a
                    href={STUDIO_INFO.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.2em] text-neutral-300 hover:text-[#C9A86A] hover:underline"
                  >
                    Studio Map ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.06] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 tracking-wider">
            <p>© 2026 {STUDIO_INFO.name}. All rights reserved.</p>
            <p className="uppercase tracking-[0.2em] text-[10px]">
              Photography & Cinematic Videography
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}