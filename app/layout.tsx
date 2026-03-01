import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: '90s Villa | Premium Private Pool Villa in Wayanad, Kerala',
  description: 'Discover 90s Villa — a luxury 3 BHK private pool villa with glass cottage in Muttil, Wayanad. Your exclusive retreat amidst Kerala\'s lush hills. Book direct for the best rates.',
  keywords: 'villa wayanad, luxury stay kerala, private pool villa, glass cottage, muttil wayanad, premium resort',
  icons: {
    icon: '/favicon.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-sans antialiased text-charcoal bg-cream`}
      >
        {children}
      </body>
    </html>
  );
}
