import { Cormorant_Garamond, Jost, Cinzel } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const sans = Jost({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const caps = Cinzel({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caps",
});

export const metadata = {
  title: "Crown Events — Weddings & Events, Ettumanoor",
  description:
    "Crown Events plans weddings, cultural ceremonies, and celebrations in Ettumanoor, Kottayam. Affordable, beautifully crafted events — smiles on your lips, beautiful memories in your heart.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${caps.variable}`}>
      <body>{children}</body>
    </html>
  );
}
