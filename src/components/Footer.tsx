import Link from "next/link";
import { STUDIO_INFO } from "@/data/studioData";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.08] text-neutral-400 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Column 1: Brand Signature */}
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
              Fine-art weddings, editorial portraits, milestone celebrations, and commercial visuals crafted with timeless elegance since {STUDIO_INFO.established}.
            </p>
          </div>

          {/* Column 2: Navigation */}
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

          {/* Column 3: Studio Contact */}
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
            Crafted for Timeless Storytelling
          </p>
        </div>
      </div>
    </footer>
  );
}