import type { Metadata, Viewport } from "next";
import { League_Spartan, Lora } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const spartan = League_Spartan({
  variable: "--font-spartan",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joto Ramen | Japan x Kenya",
  description: "The First Ramen Specialty House in Kenya. A Culinary Handshake.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spartan.variable} ${lora.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
