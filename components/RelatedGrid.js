"use client";

import { helmets } from "@/data/helmets";
import { useEnquiry } from "@/contexts/EnquiryContext";
import HelmetCard from "./HelmetCard";

export default function RelatedGrid({ currentId, category }) {
  const { openEnquiry } = useEnquiry();

  const related = helmets.filter((h) => h.id !== currentId && h.category === category).slice(0, 4);
  const list = related.length > 0 ? related : helmets.filter((h) => h.id !== currentId).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 border-t border-line">
      <div className="text-center mb-14">
        <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">You Might Also Like</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink">More from {category}</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
        {list.map((helmet) => (
          <HelmetCard key={helmet.id} helmet={helmet} onEnquire={openEnquiry} />
        ))}
      </div>
    </section>
  );
}
