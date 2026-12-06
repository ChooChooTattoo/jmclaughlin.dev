import type { Metadata } from "next";
import { Lora, Satisfy } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "./siteMetadata";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lora",
  display: "swap",
});

const satisfy = Satisfy({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-satisfy",
  display: "swap",
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en" className={`${lora.variable} ${satisfy.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
