import type { Metadata } from "next";
import Script from "next/script";
import { Public_Sans, Rubik } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "./globals.css";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik", display: "swap" });
const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${rubik.variable} ${publicSans.variable}`}>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {/* Umami analytics (stats.guillaumejacquart.com). Skipped in dev. */}
        {process.env.NODE_ENV !== "development" && (
          <Script
            src="https://stats.guillaumejacquart.com/script.js"
            data-website-id="657e08b4-de27-4e4c-8311-4cd1205d3e9a"
          />
        )}
      </body>
    </html>
  );
}
