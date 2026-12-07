"use client";

import { useState, FormEvent } from "react";
import { STUDIO_INFO } from "@/data/studioData";

// Paste your Web3Forms Access Key inside the quotes below:
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [shootType, setShootType] = useState(
    "Photography + Videography (Full Coverage)"
  );
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Inquiry: ${shootType} - ${name}`,
          from_name: `${STUDIO_INFO.name} Website`,
          name,
          phone,
          email: email || "Not provided",
          shoot_type: shootType,
          preferred_date: eventDate || "Flexible",
          location: location || "Not specified",
          message: message || "No additional notes",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          "Could not send email right now. Please use the WhatsApp button below to send your inquiry directly."
        );
      }
    } catch {
      setErrorMsg(
        "Network error. Please use the WhatsApp button below to send your inquiry directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppUrl = () => {
    const text = `Hi ${STUDIO_INFO.name}! I would like to inquire about a shoot.
Name: ${name || "Not provided"}
Phone: ${phone || "Not provided"}
Service: ${shootType}
Preferred Date: ${eventDate || "Flexible"}
Location: ${location || "Not specified"}
Details: ${message || "Looking for package details"}`;

    return `https://wa.me/${STUDIO_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#060606] text-[#F5F5F0] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-[#C9A86A] text-[11px] uppercase tracking-[0.35em] mb-3">
            Reservations & Inquiries
          </p>
          <h1 className="text-5xl sm:text-6xl font-light mb-5">
            Begin Your Story
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base font-light leading-relaxed">
            Share the details of your upcoming wedding, portrait session, event film, or brand commission. We respond with date availability and tailored packages.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Studio Card */}
          <div className="lg:col-span-4">
            <div className="p-10 bg-[#0B0B0B] border border-white/[0.08] space-y-8">
              <div>
                <h2 className="text-3xl font-light mb-1">{STUDIO_INFO.name}</h2>
                <p className="font-editorial italic text-lg text-[#C9A86A]">
                  “{STUDIO_INFO.tagline}”
                </p>
              </div>

              <div className="space-y-5 text-sm font-light border-t border-white/[0.08] pt-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 mb-1">
                    Direct Line & WhatsApp
                  </p>
                  <a
                    href={`tel:+${STUDIO_INFO.phoneRaw}`}
                    className="text-neutral-200 hover:text-[#C9A86A] transition"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 mb-1">
                    Electronic Mail
                  </p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="text-neutral-200 hover:text-[#C9A86A] transition"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 mb-1">
                    Instagram
                  </p>
                  <a
                    href={STUDIO_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-200 hover:text-[#C9A86A] transition"
                  >
                    {STUDIO_INFO.instagramHandle} ↗
                  </a>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 mb-1">
                    Studio Address
                  </p>
                  <a
                    href={STUDIO_INFO.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A86A] hover:underline"
                  >
                    Open Google Maps ↗
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <a
                  href={`https://wa.me/${STUDIO_INFO.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-6 py-4 border border-[#C9A86A] text-[#C9A86A] hover:bg-[#C9A86A] hover:text-black text-[11px] font-semibold uppercase tracking-[0.22em] transition"
                >
                  Instant WhatsApp Chat
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8">
            <div className="p-8 sm:p-12 bg-[#0B0B0B] border border-white/[0.08]">
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-12 h-12 border border-[#C9A86A] text-[#C9A86A] flex items-center justify-center mx-auto text-lg">
                    ✓
                  </div>
                  <h3 className="text-3xl font-light">
                    Thank You, {name}
                  </h3>
                  <p className="text-neutral-400 text-sm font-light max-w-md mx-auto leading-relaxed">
                    Your inquiry has been delivered to our studio inbox. For immediate assistance, you can also forward these details on WhatsApp.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-8 py-4 bg-[#C9A86A] hover:bg-[#DFC286] text-black text-[11px] font-semibold uppercase tracking-[0.22em] transition"
                    >
                      Send via WhatsApp ↗
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto px-7 py-4 border border-white/15 hover:border-white/40 text-[11px] uppercase tracking-[0.22em] transition"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Service Required *
                      </label>
                      <select
                        value={shootType}
                        onChange={(e) => setShootType(e.target.value)}
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                      >
                        <option value="Photography + Videography (Full Coverage)">
                          Photography + Videography (Full Coverage)
                        </option>
                        <option value="Weddings & Pre-Weddings (Photography)">
                          Weddings & Pre-Weddings (Photography)
                        </option>
                        <option value="Cinematic Wedding Films (Videography)">
                          Cinematic Wedding Films (Videography)
                        </option>
                        <option value="Studio & Outdoor Portraits">
                          Studio & Outdoor Portraits
                        </option>
                        <option value="Events & Aftermovie Reels">
                          Events & Aftermovie Reels
                        </option>
                        <option value="Commercial & Brand Media (Photo / Video)">
                          Commercial & Brand Media (Photo / Video)
                        </option>
                        <option value="Other / Custom Project">
                          Other / Custom Project
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                        Venue / City
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Event location"
                        className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.25em] text-neutral-400 mb-2.5">
                      Project Details
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your event schedule, number of days, or photo & video requirements..."
                      className="w-full px-4 py-3.5 bg-[#060606] border border-white/10 focus:border-[#C9A86A] focus:outline-none text-sm text-white font-light"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-4 border border-red-900 bg-red-950/40 text-red-300 text-xs space-y-2">
                      <p>{errorMsg}</p>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[#C9A86A] underline font-medium"
                      >
                        Send via WhatsApp Instead ↗
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#C9A86A] hover:bg-[#DFC286] disabled:opacity-50 text-black text-[11px] font-semibold uppercase tracking-[0.25em] transition"
                  >
                    {isSubmitting ? "Sending..." : "Send Booking Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}