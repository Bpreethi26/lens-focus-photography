import Link from "next/link";
import { STUDIO_INFO } from "@/data/studioData";
import Reveal from "@/components/Reveal";

const SERVICES_LIST = [
  {
    number: "01",
    title: "Weddings & Pre-Weddings",
    subtitle: "Full-Day Coverage & Cinematic Storytelling",
    description:
      "From intimate engagements to grand multi-day wedding celebrations, we capture candid emotions, sacred rituals, and timeless couple portraits.",
    includes: [
      "Candid & traditional photography coverage",
      "Pre-wedding outdoor or studio couple sessions",
      "High-resolution color-graded digital gallery",
      "Handcrafted heirloom wedding albums",
    ],
  },
  {
    number: "02",
    title: "Studio & Outdoor Portraits",
    subtitle: "Individuals, Families, Maternity & Kids",
    description:
      "Relaxed, guided portrait sessions designed to bring out natural expressions—with sculpted studio lighting or golden-hour backdrops.",
    includes: [
      "Individual, couple, and family portrait sessions",
      "Maternity, newborn, and milestone kids shoots",
      "Multiple outfit and backdrop changes",
      "Fine-art retouched high-res files & prints",
    ],
  },
  {
    number: "03",
    title: "Events & Celebrations",
    subtitle: "Birthdays, Corporate & Stage Events",
    description:
      "Complete visual documentation for milestone gatherings and corporate occasions so you can stay present while we preserve every detail.",
    includes: [
      "Birthday celebrations, baby showers & anniversaries",
      "Corporate summits, launches & executive portraits",
      "Concerts, cultural programs & live stage events",
      "Priority highlight previews for immediate sharing",
    ],
  },
  {
    number: "04",
    title: "Commercial & Brand Shoots",
    subtitle: "Products, Fashion & Business Visuals",
    description:
      "Clean, editorial-grade imagery built to elevate your brand across websites, e-commerce catalogs, menus, and campaigns.",
    includes: [
      "E-commerce & creative tabletop product photography",
      "Fashion lookbooks & model portfolio shoots",
      "Culinary, interior, and architectural photography",
      "Commercial usage rights & web-ready exports",
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    detail:
      "Share your date, venue, and creative vision via our inquiry form or WhatsApp.",
  },
  {
    step: "02",
    title: "Production",
    detail:
      "We plan lighting, timelines, and compositions, capturing your session effortlessly.",
  },
  {
    step: "03",
    title: "Curation",
    detail:
      "Receive your individually color-graded high-resolution gallery and custom albums.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#060606] text-[#F5F5F0] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="animate-hero-1 text-center max-w-2xl mx-auto mb-20">
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-3">
            Commissions & Packages
          </p>
          <h1 className="text-5xl sm:text-6xl font-light mb-5">
            Photography Services
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            Every commission is tailored to your occasion and creative goals. Explore our specialties below or request a bespoke quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-28">
          {SERVICES_LIST.map((service, idx) => (
            <Reveal
              key={service.number}
              delay={idx * 100}
              className="relative p-10 bg-[#0B0B0B] border border-white/[0.08] hover:border-[#C9A86A]/45 transition duration-500 flex flex-col justify-between group overflow-hidden"
            >
              <span className="absolute top-0 left-0 w-full h-[2px] bg-[#C9A86A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[#C9A86A] font-mono text-xs tracking-widest">
                    {service.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Bespoke Package
                  </span>
                </div>
                <h2 className="text-3xl font-light mb-2 group-hover:text-[#C9A86A] transition">
                  {service.title}
                </h2>
                <p className="text-[#C9A86A]/90 text-[11px] uppercase tracking-[0.2em] mb-5">
                  {service.subtitle}
                </p>
                <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8">
                  {service.description}
                </p>

                <ul className="space-y-3 border-t border-white/[0.08] pt-6 mb-10">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-neutral-300 font-light flex items-start gap-3"
                    >
                      <span className="text-[#C9A86A] text-xs mt-1">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-7 py-3.5 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.22em] transition"
                >
                  Request Quote
                </Link>
                <a
                  href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sweep px-6 py-3.5 border border-white/15 hover:border-[#C9A86A] text-neutral-300 hover:text-black text-[11px] uppercase tracking-[0.22em] transition"
                >
                  WhatsApp Us
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="bg-[#0B0B0B] border border-white/[0.08] p-10 sm:p-16">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.32em] mb-3">
              The Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-light">
              From Inquiry to Final Heirloom
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="text-center px-4">
                <span className="inline-block font-editorial italic text-3xl text-[#C9A86A] mb-3">
                  {item.step}
                </span>
                <h3 className="text-xl font-medium tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}