const reviews = [
  {
    quote:
      "Enquiry ke 3 ghante ke andar call aa gaya. Size guide se sahi fit mila, koi return nahi karna pada.",
    name: "Aarav Mehta",
    role: "Stormbreaker X1 rider, Pune",
  },
  {
    quote:
      "Highway pe 6 ghante continuous ride ki, Voyager Flip ka chin bar aur ventilation dono solid nikle.",
    name: "Simran Kaur",
    role: "Voyager Flip rider, Chandigarh",
  },
  {
    quote:
      "Off-road trip se pehle Trailhawk MX liya. Roost se face bacha, aur weight bhi kam laga poore din.",
    name: "Rohit Bhandari",
    role: "Trailhawk MX rider, Manali",
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-28 border-t border-line">
      <div className="text-center mb-16">
        <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">From the Road</p>
        <h2 className="font-display text-3xl md:text-4xl text-ink">What riders are saying</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-x-10 gap-y-14">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col">
            <span className="font-display text-4xl text-line leading-none mb-3">&ldquo;</span>
            <blockquote className="font-display text-xl leading-snug text-ink mb-6">
              {r.quote}
            </blockquote>
            <figcaption className="mt-auto pt-4 border-t border-line">
              <p className="text-ink text-sm">{r.name}</p>
              <p className="text-muted text-[11px] tracking-widest2 uppercase mt-1">{r.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
