import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import RouteTransitionOverlay from "@/components/route-transition-overlay";
import SiteHeader from "@/components/site-header";
import { getI18n } from "@/lib/i18n";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale } = await getI18n();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <body className={`${cairo.variable} antialiased`}>
        <RouteTransitionOverlay />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
