import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-44 md:pt-48 pb-32 min-h-[60vh]">
      <div className="max-w-lg mx-auto px-6 text-center">
        <p className="text-[11px] tracking-widest2 uppercase text-muted mb-6">404</p>
        <h1 className="font-display text-4xl md:text-5xl text-ink mb-6">
          This shell isn&apos;t in the catalog
        </h1>
        <p className="text-muted mb-10">
          The page you&apos;re looking for doesn&apos;t exist, or the helmet
          may have been retired from the edit.
        </p>
        <Link
          href="/catalog"
          className="text-[11px] tracking-widest2 uppercase bg-ink text-paper px-8 py-4 hover:bg-ink/85 transition-colors"
        >
          Back to Catalog
        </Link>
      </div>
    </section>
  );
}
