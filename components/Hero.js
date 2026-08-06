"use client";

import Link from "next/link";
import { useEnquiry } from "@/contexts/EnquiryContext";

export default function Hero() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="top" className="relative pt-44 md:pt-48 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-0 md:gap-16 items-center">
        <div className="order-2 md:order-1 py-16 md:py-24">
          <p className="text-[11px] tracking-widest2 uppercase text-accent mb-6">
            The Autumn Edit — ISI &amp; ECE 22.06 Certified
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-white mb-8">
            Considered
            <br />
            protection,
            <br />
            <em className="not-italic text-mutedDark">quietly worn.</em>
          </h1>
          <p className="text-mutedDark text-base md:text-lg leading-relaxed max-w-md mb-10">
            A curated edit of full-face, modular, off-road and open-face
            helmets. Every shell crash-rated, every liner removable. Send an
            enquiry and we&apos;ll call you back the same day.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <button
              onClick={() => openEnquiry()}
              className="text-[11px] tracking-widest2 uppercase bg-accent text-white px-8 py-4 hover:bg-accent/85 transition-colors"
            >
              Send an Enquiry
            </button>
            <Link
              href="/catalog"
              className="text-[11px] tracking-widest2 uppercase text-white border-b border-white/70 pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Discover the Edit
            </Link>
          </div>
        </div>

        <div className="order-1 md:order-2 relative aspect-[4/5] md:aspect-[3/4] bg-charcoal overflow-hidden">
          <svg
            viewBox="0 0 320 320"
            className="w-full h-full p-10 md:p-16"
            role="img"
            aria-label="Editorial illustration of a full-face motorcycle helmet"
          >
            <defs>
              <linearGradient id="shellGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F2F2F2" />
                <stop offset="100%" stopColor="#B7BBC0" />
              </linearGradient>
            </defs>
            <path
              d="M60 190 C60 100 120 40 200 40 C260 40 280 90 278 150 C276 210 250 260 190 275 L150 280 C90 285 60 260 60 190 Z"
              fill="url(#shellGrad)"
              stroke="#FFFFFF"
              strokeOpacity="0.25"
              strokeWidth="1.5"
            />
            <path
              d="M75 175 C78 120 120 70 195 68 C240 67 258 100 256 145"
              fill="none"
              stroke="#0D0D0D"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M65 195 L270 165 C272 195 255 235 200 258 L150 265 C100 268 68 245 65 195 Z"
              fill="#0D0D0D"
              fillOpacity="0.95"
              stroke="#FFFFFF"
              strokeOpacity="0.15"
              strokeWidth="1"
            />
            <circle cx="200" cy="60" r="4" fill="#E10600" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-wrap gap-x-14 gap-y-6 border-t border-lineDark py-8">
          <div>
            <div className="font-display text-2xl md:text-3xl text-white">10+</div>
            <div className="text-[11px] tracking-widest2 uppercase text-mutedDark mt-1">
              Models in stock
            </div>
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl text-white">24h</div>
            <div className="text-[11px] tracking-widest2 uppercase text-mutedDark mt-1">
              Enquiry response
            </div>
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl text-white">4.6</div>
            <div className="text-[11px] tracking-widest2 uppercase text-mutedDark mt-1">
              Avg. rider rating
            </div>
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl text-white">6,000+</div>
            <div className="text-[11px] tracking-widest2 uppercase text-mutedDark mt-1">
              Riders fitted
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
