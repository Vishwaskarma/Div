import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "./theme-registry";
import { EnquiryProvider } from "@/contexts/EnquiryContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "HelmetHub — Considered Protection, Quietly Worn",
  description:
    "A curated edit of full-face, modular, off-road and open-face motorcycle helmets. ISI & ECE 22.06 certified, sold by enquiry with a 24-hour callback.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body bg-paper text-ink">
        <ThemeRegistry>
          <EnquiryProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </EnquiryProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
