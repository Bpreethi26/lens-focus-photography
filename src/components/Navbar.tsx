"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDIO_INFO } from "@/data/studioData";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#060606]/90 backdrop-blur-xl border-b border-white/[0.08] py-1"
          : "bg-[#060606]/70 backdrop-blur-md border-b border-white/[0.04] py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.jpg"
              alt={STUDIO_INFO.name}
              className="h-14 sm:h-16 w-auto object-contain mix-blend-lighten transition duration-500 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1.5 text-[11px] uppercase tracking-[0.25em] transition duration-300 group ${
                    isActive
                      ? "text-[#C9A86A]"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#C9A86A] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="btn-sweep ml-2 px-6 py-3 border border-[#C9A86A] text-[#C9A86A] hover:text-black text-[11px] font-medium uppercase tracking-[0.22em] transition duration-300"
            >
              Book a Shoot
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-neutral-300 hover:text-[#C9A86A] p-2 text-xl"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080808]/95 backdrop-blur-xl border-b border-white/10 px-6 pt-4 pb-8 space-y-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-xs uppercase tracking-[0.25em] ${
                pathname === link.href ? "text-[#C9A86A]" : "text-neutral-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center mt-4 px-6 py-3.5 bg-[#C9A86A] text-black text-xs font-semibold uppercase tracking-[0.22em]"
          >
            Book a Shoot
          </Link>
        </div>
      )}
    </header>
  );
}