"use client";

import Image from "next/image";
import Link from "next/link";

export default function HelmetCard({ helmet, onEnquire }) {
  return (
    <div className="group flex flex-col bg-white border border-line hover:border-accent/40 hover:shadow-lg transition-all duration-300">
      <Link href={`/catalog/${helmet.id}`} className="relative aspect-[3/4] overflow-hidden bg-sand block">
        <Image
          src={helmet.image}
          alt={helmet.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        {helmet.rating >= 4.7 && (
          <span className="absolute top-4 left-4 text-[10px] tracking-widest2 uppercase bg-accent text-white px-2.5 py-1">
            Editor&apos;s pick
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onEnquire(helmet);
          }}
          className="absolute inset-x-4 bottom-4 bg-accent text-white text-[11px] tracking-widest2 uppercase py-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          Enquire Now
        </button>
      </Link>

      <div className="p-4">
        <p className="text-[10px] tracking-widest2 uppercase text-muted mb-1.5">
          {helmet.category}
        </p>
        <Link href={`/catalog/${helmet.id}`}>
          <h3 className="font-display text-lg text-ink leading-snug hover:text-accent transition-colors">
            {helmet.name}
          </h3>
        </Link>
        <p className="text-muted text-sm mt-1 mb-2">{helmet.tagline}</p>
        <div className="flex items-baseline justify-between">
          <span className="text-accent font-semibold text-base">₹{helmet.price.toLocaleString("en-IN")}</span>
          <span className="text-[11px] text-muted">{helmet.certification}</span>
        </div>
      </div>
    </div>
  );
}
