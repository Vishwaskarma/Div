"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useEnquiry } from "@/contexts/EnquiryContext";

const navLinks = [
  { label: "Catalog", href: "/catalog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black">
      {/* thin announcement bar */}
      <div className="bg-accent text-white text-center text-[11px] tracking-widest2 uppercase py-2.5 px-4">
        Free enquiry callback within 24 hours — pan-India delivery
      </div>

      <nav
        className={`transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_0_#2A2A2A]" : ""}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 grid grid-cols-[1fr_auto_1fr] md:grid-cols-3 items-center">
          <div className="flex items-center gap-8 justify-self-start">
            <IconButton
              className="md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              sx={{ color: "#FFFFFF", ml: -1.5 }}
            >
              <MenuIcon />
            </IconButton>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] tracking-widest2 uppercase whitespace-nowrap transition-colors ${
                    pathname === link.href ? "text-white" : "text-white/55 hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/"
            className="font-display text-xl sm:text-2xl md:text-3xl tracking-wide justify-self-center whitespace-nowrap"
          >
            <span className="text-white">HELMET</span>
            <span className="text-accent">HUB</span>
          </Link>

          <div className="justify-self-end">
            <button
              onClick={() => openEnquiry()}
              className="hidden md:block text-[11px] tracking-widest2 uppercase bg-accent text-white px-5 py-2.5 hover:bg-accent/85 transition-colors whitespace-nowrap"
            >
              Enquiry
            </button>
            <div className="md:hidden w-10" aria-hidden="true" />
          </div>
        </div>
      </nav>

      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { backgroundColor: "#0A0A0A", color: "#FFFFFF", width: 280 } }}
      >
        <div className="flex justify-end p-3">
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu" sx={{ color: "#FFFFFF" }}>
            <CloseIcon />
          </IconButton>
        </div>
        <div className="flex flex-col gap-1 px-6">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="py-4 border-b border-lineDark text-[12px] tracking-widest2 uppercase text-white"
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-4 border-b border-lineDark text-[12px] tracking-widest2 uppercase text-white"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              openEnquiry();
            }}
            className="mt-6 text-[11px] tracking-widest2 uppercase bg-accent text-white py-3.5"
          >
            Send Enquiry
          </button>
        </div>
      </Drawer>
    </header>
  );
}
