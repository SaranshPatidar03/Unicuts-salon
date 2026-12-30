import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unicuts Salon | Look Fresh, Feel Confident",
  description:
    "Your Neighbourhood Salon for Complete Grooming. Hair | Skin | Grooming — Haircuts, beard grooming, facials, hair spa, threading & waxing, manicure & pedicure, detan, and combo offers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-obsidian text-cream font-sans selection:bg-gold/30">
        {children}
      </body>
    </html>
  );
}
