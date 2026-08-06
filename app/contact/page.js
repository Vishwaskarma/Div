import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import ScheduleIcon from "@mui/icons-material/Schedule";
import RoomIcon from "@mui/icons-material/Room";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = {
  title: "Contact — HelmetHub",
  description: "Send HelmetHub an enquiry, or reach us directly by phone, email or WhatsApp.",
};

const details = [
  { icon: PhoneIcon, label: "Phone / WhatsApp", value: "+91 98765 43210" },
  { icon: EmailIcon, label: "Email", value: "hello@helmethub.in" },
  { icon: ScheduleIcon, label: "Hours", value: "Mon–Sat, 10am–7pm IST" },
  { icon: RoomIcon, label: "Ships from", value: "Pune, Maharashtra — pan-India" },
];

export default function ContactPage() {
  return (
    <section className="pt-44 md:pt-48 pb-24 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">Get In Touch</p>
          <h1 className="font-display text-4xl md:text-5xl text-ink mb-5">Talk to us before you buy</h1>
          <p className="text-muted text-base leading-relaxed">
            Tell us your head size, budget and how you ride — full-face for
            the highway, half-shell for the commute, off-road for the trail.
            We&apos;ll call or email back within 24 hours with a
            recommendation.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 md:gap-20 max-w-5xl mx-auto">
          <div className="flex flex-col gap-10">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <Icon sx={{ fontSize: 22, color: "#1A1A1A", mt: "2px" }} />
                <div>
                  <p className="text-[11px] tracking-widest2 uppercase text-muted mb-1">{label}</p>
                  <p className="text-ink text-base">{value}</p>
                </div>
              </div>
            ))}

            <div className="border-t border-line pt-8 mt-2">
              <p className="text-[11px] tracking-widest2 uppercase text-muted mb-3">
                Not sure of your size?
              </p>
              <p className="text-muted text-sm leading-relaxed">
                Measure your head circumference in cm just above the
                eyebrows, and add it to your message below — we&apos;ll match
                it to the right shell size.
              </p>
            </div>
          </div>

          <div className="bg-sand border border-line p-8 md:p-10">
            <h2 className="font-display text-2xl text-ink mb-6">Send an enquiry</h2>
            <EnquiryForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}
