"use client";

import Link from "next/link";
import { useEnquiry } from "@/contexts/EnquiryContext";

export default function Footer() {
  const { openEnquiry } = useEnquiry();

  return (
    <footer id="enquiry" className="bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 text-center">
        <p className="text-[11px] tracking-widest2 uppercase text-accent mb-4">Get In Touch</p>
        <h2 className="font-display text-3xl md:text-4xl text-white mb-5">
          Not sure which to choose?
        </h2>
        <p className="text-mutedDark max-w-md mx-auto mb-10">
          Send an enquiry with your size, budget and use-case — we&apos;ll
          suggest the right helmet for you.
        </p>
        <button
          onClick={() => openEnquiry()}
          className="text-[11px] tracking-widest2 uppercase bg-accent text-white px-8 py-4 hover:bg-accent/85 transition-colors"
        >
          Send an Enquiry
        </button>
      </div>

      <div className="border-t border-lineDark bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="font-display text-2xl">
              <span className="text-white">HELMET</span>
              <span className="text-accent">HUB</span>
            </Link>
            <p className="text-mutedDark text-sm mt-4 max-w-[220px]">
              A curated edit of crash-rated helmets, sold by enquiry, not by
              the shelf.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-widest2 uppercase text-mutedDark mb-4">Explore</p>
            <ul className="flex flex-col gap-3 text-sm text-white/80">
              <li><Link href="/catalog" className="hover:text-accent transition-colors">Full Catalog</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-widest2 uppercase text-mutedDark mb-4">Categories</p>
            <ul className="flex flex-col gap-3 text-sm text-white/80">
              <li><Link href="/catalog?category=Full+Face" className="hover:text-accent transition-colors">Full Face</Link></li>
              <li><Link href="/catalog?category=Modular" className="hover:text-accent transition-colors">Modular</Link></li>
              <li><Link href="/catalog?category=Off-Road" className="hover:text-accent transition-colors">Off-Road</Link></li>
              <li><Link href="/catalog?category=Open+Face" className="hover:text-accent transition-colors">Open Face</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-widest2 uppercase text-mutedDark mb-4">Reach Us</p>
            <ul className="flex flex-col gap-3 text-sm text-white/80">
              <li>hello@helmethub.in</li>
              <li>+91 98765 43210</li>
              <li>Mon–Sat, 10am–7pm IST</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-lineDark bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-widest2 uppercase text-mutedDark">
          <span>© {new Date().getFullYear()} HelmetHub</span>
          <span>Made for riders, not for shelves</span>
        </div>
      </div>
    </footer>
  );
}
