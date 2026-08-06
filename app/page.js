import Hero from "@/components/Hero";
import HelmetGrid from "@/components/HelmetGrid";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <HelmetGrid
        id="catalog"
        limit={8}
        showFilters={true}
        eyebrow="The Catalog"
        title="Every shell, every size"
      />
      <WhyUs />
      <Testimonials />
      <FAQ />
    </>
  );
}
