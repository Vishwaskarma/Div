import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { helmets } from "@/data/helmets";
import HelmetCard from "@/components/HelmetCard";
import EnquireButton from "@/components/EnquireButton";
import RelatedGrid from "@/components/RelatedGrid";

export function generateStaticParams() {
  return helmets.map((h) => ({ id: h.id }));
}

export function generateMetadata({ params }) {
  const helmet = helmets.find((h) => h.id === params.id);
  if (!helmet) return {};
  return {
    title: `${helmet.name} — HelmetHub`,
    description: helmet.tagline,
  };
}

export default function HelmetDetailPage({ params }) {
  const helmet = helmets.find((h) => h.id === params.id);
  if (!helmet) notFound();

  const specs = [
    { label: "Category", value: helmet.category },
    { label: "Certification", value: helmet.certification },
    { label: "Weight", value: helmet.weight },
    { label: "Rider rating", value: `${helmet.rating} / 5` },
  ];

  return (
    <>
      <section className="pt-40 md:pt-44">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pb-4">
          <div className="flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-muted">
            <Link href="/catalog" className="hover:text-ink transition-colors">
              Catalog
            </Link>
            <span>/</span>
            <span className="text-ink">{helmet.name}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16 py-10 md:py-16">
          <div className="relative aspect-[3/4] bg-sand overflow-hidden">
            <Image
              src={helmet.image}
              alt={helmet.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {helmet.rating >= 4.7 && (
              <span className="absolute top-4 left-4 text-[10px] tracking-widest2 uppercase bg-accent text-white px-2.5 py-1">
                Editor&apos;s pick
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">
              {helmet.category}
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-ink leading-tight mb-4">
              {helmet.name}
            </h1>
            <p className="text-muted text-base leading-relaxed mb-8">{helmet.description}</p>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-display text-3xl text-accent">
                ₹{helmet.price.toLocaleString("en-IN")}
              </span>
              <span className="text-[11px] tracking-widest2 uppercase text-muted">
                {helmet.certification}
              </span>
            </div>

            <EnquireButton
              helmet={helmet}
              className="text-[11px] tracking-widest2 uppercase bg-accent text-white px-8 py-4 hover:bg-accent/85 transition-colors self-start mb-10"
            >
              Send an Enquiry
            </EnquireButton>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 bg-charcoal p-6 md:p-8">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt className="text-[11px] tracking-widest2 uppercase text-mutedDark mb-1">
                    {s.label}
                  </dt>
                  <dd className="text-white text-sm">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <RelatedGrid currentId={helmet.id} category={helmet.category} />
    </>
  );
}
