import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kisan Vakil — Contract Safety Tool",
  description:
    "Kisan Vakil helps farmers understand and analyze agricultural contracts using AI. Detect risks, listen to explanations in Hindi and Marathi.",
  keywords: ["kisan vakil", "farmer contract", "agricultural contract analyzer", "किसान वकील"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className={`${inter.variable} font-sans antialiased bg-zinc-50`}>
        {children}
      </body>
    </html>
  );
}
