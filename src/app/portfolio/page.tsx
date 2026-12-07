import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";
import VideoShowcase from "@/components/VideoShowcase";

export default function PortfolioPage() {
  return (
    <div className="bg-[#070707] text-[#F5F5F0] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-3">
            The Archive
          </p>
          <h1 className="text-5xl sm:text-6xl font-light mb-5">
            Studio Portfolio
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            A curated collection of fine-art photography and cinematic films across weddings, portraits, celebrations, and brand commissions.
          </p>
        </div>

        {/* Photography Gallery */}
        <GalleryGrid />

        {/* Videography & Films Section */}
        <VideoShowcase />

        <div className="mt-24 pt-16 border-t border-white/[0.08] text-center">
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.3em] mb-3">
            Bespoke Commissions
          </p>
          <h2 className="text-3xl sm:text-4xl font-light mb-6">
            Planning an Upcoming Event or Shoot?
          </h2>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition"
          >
            Inquire for Availability
          </Link>
        </div>
      </div>
    </div>
  );
}