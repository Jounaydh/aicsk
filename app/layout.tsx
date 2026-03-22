import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import RouteTransitionOverlay from "@/components/route-transition-overlay";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "AICSK School Website",
  description: "School landing page with an orbital timeline hero section.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cairo.variable} antialiased`}>
        <RouteTransitionOverlay />
        {children}
      </body>
    </html>
  );
}
