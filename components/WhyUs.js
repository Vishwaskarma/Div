import VerifiedIcon from "@mui/icons-material/Verified";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

const points = [
  {
    icon: VerifiedIcon,
    title: "ISI & ECE certified",
    desc: "Every shell is crash-rated. No shortcuts.",
  },
  {
    icon: LocalShippingIcon,
    title: "Pan-India delivery",
    desc: "2–5 days to your door, fully tracked.",
  },
  {
    icon: SupportAgentIcon,
    title: "24h enquiry response",
    desc: "Send an enquiry, hear back within a day.",
  },
  {
    icon: CurrencyRupeeIcon,
    title: "Transparent pricing",
    desc: "No hidden charges. What you see is what you pay.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-sand border-y border-line">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">Why HelmetHub</p>
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            Protection first, everything else after
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {points.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center gap-4">
              <Icon sx={{ fontSize: 24, color: "#1A1A1A" }} />
              <h3 className="font-display text-lg text-ink">{title}</h3>
              <p className="text-muted text-sm max-w-[200px]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
