import type { Metadata } from "next";
import { Great_Vibes, Hanken_Grotesk, Literata } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { Header, BottomNav } from "@/components/Navigation";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roops Delights | Served With Love",
  description: "Artisan home-baked delights, served with love. Order online and track via WhatsApp.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${literata.variable} ${hanken.variable} ${greatVibes.variable} min-h-screen`}
      >
        <CartProvider>
          <Header />
          <main className="pt-16 md:pt-20 pb-24 md:pb-8 min-h-screen">{children}</main>
          <BottomNav />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
