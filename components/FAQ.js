"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useState } from "react";

const faqs = [
  {
    q: "Enquiry karne ke baad kya hota hai?",
    a: "Aapki enquiry humari team ko turant milti hai. Hum 24 ghante ke andar aapko call ya email karke size, budget aur use-case confirm karte hain, phir order finalize hota hai.",
  },
  {
    q: "Sahi size kaise choose karun?",
    a: "Apne forehead ke upar, kaano ke thoda upar se, ek measuring tape se sar ka circumference (cm mein) le lijiye. Enquiry form mein ye number daal dijiye — hum sahi size suggest kar denge.",
  },
  {
    q: "Delivery mein kitna time lagta hai?",
    a: "Pan-India delivery 2–5 working days mein ho jaati hai, fully tracked. Metro cities mein zyaadatar 2–3 din lagte hain.",
  },
  {
    q: "Return ya exchange possible hai?",
    a: "Haan — agar size fit nahi baithta, 7 din ke andar free exchange available hai, bashart helmet unused ho aur original packaging mein ho.",
  },
  {
    q: "Certification kaise verify karun?",
    a: "Har helmet ki listing mein certification (ISI / ECE 22.06 / DOT / FIM) mention hai. Delivery ke saath certification card bhi aata hai.",
  },
];

export default function FAQ() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-sand border-y border-line">
      <div className="max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-28">
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-widest2 uppercase text-muted mb-4">Questions</p>
          <h2 className="font-display text-3xl md:text-4xl text-ink">Before you enquire</h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((item, i) => (
            <Accordion
              key={item.q}
              expanded={expanded === i}
              onChange={() => setExpanded(expanded === i ? false : i)}
              disableGutters
              square
              elevation={0}
              sx={{
                backgroundColor: "transparent",
                borderTop: i === 0 ? "1px solid #E5E5E5" : "none",
                borderBottom: "1px solid #E5E5E5",
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={
                  expanded === i ? (
                    <RemoveIcon sx={{ color: "#1A1A1A", fontSize: 20 }} />
                  ) : (
                    <AddIcon sx={{ color: "#1A1A1A", fontSize: 20 }} />
                  )
                }
                sx={{ px: 0, py: 1 }}
              >
                <span className="font-display text-lg text-ink pr-4">{item.q}</span>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pb: 3 }}>
                <p className="text-muted text-sm leading-relaxed max-w-2xl">{item.a}</p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
