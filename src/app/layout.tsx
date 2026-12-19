import type { Metadata } from "next";
import { Inter, Newsreader, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-urdu",
});

export const metadata: Metadata = {
  title: "ReadFlow AI — Intelligent Reading Assistant",
  description:
    "Read PDFs and documents with instant contextual word meanings, Urdu & multilingual translations, plain-English simplification, and automatic vocabulary flashcards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${notoUrdu.variable}`}
    >
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#18181B]">
        {children}
      </body>
    </html>
  );
}
