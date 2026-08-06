import VerifiedIcon from "@mui/icons-material/Verified";
import TuneIcon from "@mui/icons-material/Tune";
import PriceCheckIcon from "@mui/icons-material/PriceCheck";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

export const metadata = {
  title: "Our Story — HelmetHub",
  description: "Why HelmetHub sells by enquiry, not by the shelf — our story, milestones and values.",
};

const milestones = [
  {
    year: "2019",
    title: "Started as a two-person import desk",
    desc: "Sourced ECE-certified shells directly from factories in Italy and Thailand that Indian riders couldn't easily buy, and sold them out of a single WhatsApp number.",
  },
  {
    year: "2021",
    title: "Built our own fit-testing bench",
    desc: "Every model now gets measured against seven head-shape profiles before it's listed, so the size chart reflects real fit, not just the manufacturer's claim.",
  },
  {
    year: "2023",
    title: "Crossed 5,000 riders fitted",
    desc: "Word of mouth took over from ads. Return rate on wrong-size orders dropped below 3%, which is the number we still measure ourselves against.",
  },
  {
    year: "2025",
    title: "Went enquiry-only, dropped showroom markup",
    desc: "No retail floor, no walk-in markup. Every order starts with a human conversation about your head size, riding style and budget — then we ship.",
  },
];

const values = [
  {
    icon: VerifiedIcon,
    title: "Certification, non-negotiable",
    desc: "If a shell isn't ISI, ECE 22.06, DOT or FIM rated, it doesn't get listed. No exceptions for a nicer price point.",
  },
  {
    icon: TuneIcon,
    title: "Fit over fashion",
    desc: "We'll talk you out of a helmet that looks great but doesn't suit your head shape. A helmet that doesn't fit doesn't protect.",
  },
  {
    icon: SupportAgentIcon,
    title: "A conversation, not a cart",
    desc: "Every order starts with an enquiry call. It's slower than checkout, but it's how we keep the return rate near zero.",
  },
  {
    icon: PriceCheckIcon,
    title: "Transparent pricing",
    desc: "The price you see is the price you pay — no showroom markup, no last-minute add-ons at delivery.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-44 md:pt-48 pb-20 md:pb-24">
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
          <p className="text-[11px] tracking-widest2 uppercase text-muted mb-6">Our Story</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.1] text-ink mb-8">
            We started HelmetHub because the right helmet
            <span className="text-muted"> shouldn&apos;t be a guess.</span>
          </h1>
          <p className="text-muted text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Most helmet shopping in India happens in five minutes at a
            showroom counter, under fluorescent light, with no real
            conversation about head shape or riding style. We built HelmetHub
            to slow that down — one enquiry, one fitting conversation, one
            helmet that actually protects you.
          </p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-24 md:py-28">
          <div className="text-center mb-16">
            <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">Since 2019</p>
            <h2 className="font-display text-3xl md:text-4xl text-ink">How we got here</h2>
          </div>

          <div className="flex flex-col">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`grid md:grid-cols-[120px_1fr] gap-4 md:gap-10 py-9 ${
                  i !== 0 ? "border-t border-line" : ""
                }`}
              >
                <div className="font-display text-2xl md:text-3xl text-ink">{m.year}</div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl text-ink mb-2">{m.title}</h3>
                  <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand border-y border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-28">
          <div className="text-center mb-16">
            <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">What We Hold To</p>
            <h2 className="font-display text-3xl md:text-4xl text-ink">Our values</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center gap-4">
                <Icon sx={{ fontSize: 24, color: "#1A1A1A" }} />
                <h3 className="font-display text-lg text-ink">{title}</h3>
                <p className="text-muted text-sm max-w-[220px]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
