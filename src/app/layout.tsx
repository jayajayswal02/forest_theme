import type { Metadata } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Enchanted Forest Birthday Wonderland",
  description:
    "Step into a magical Enchanted Forest Birthday Wonderland filled with glowing lanterns, fireflies, interactive birthday cake, keepsake memories, and wishes written in the stars.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cormorant.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#0e3431] text-[#f6fffd] selection:bg-[#7ce8db]/30 selection:text-[#ffe094]">
        {children}
      </body>
    </html>
  );
}
