import HelmetGrid from "@/components/HelmetGrid";

export const metadata = {
  title: "Full Catalog — HelmetHub",
  description: "Browse every full-face, modular, off-road and open-face helmet in the HelmetHub edit.",
};

export default function CatalogPage({ searchParams }) {
  const initialCategory = searchParams?.category || "All";

  return (
    <>
      <section className="pt-44 md:pt-48 pb-4 max-w-7xl mx-auto px-6 md:px-10 text-center">
        <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">Full Catalog</p>
        <h1 className="font-display text-4xl md:text-5xl text-ink mb-5">
          Ten shells, no filler
        </h1>
        <p className="text-muted max-w-xl mx-auto">
          Every helmet we sell, in one place. Filter by riding style, sort by
          price or rating, and send an enquiry when you find the one.
        </p>
      </section>

      <HelmetGrid
        id="catalog"
        showFilters={true}
        showSort={true}
        initialCategory={initialCategory}
        eyebrow="Browse"
        title="Choose your riding style"
      />
    </>
  );
}
