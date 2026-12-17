import { getT } from "../features/i18n/server";
import { I18nProvider } from "next-i18next/client";
import { getResources } from "../features/i18n/server";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "../public/fonts/inter-variable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const jakarta = localFont({ src: "../public/fonts/plus-jakarta-sans.ttf", variable: "--font-jakarta", weight: "200 800", display: "swap" });
const garamond = localFont({ src: "../public/fonts/eb-garamond.ttf", variable: "--font-eb-garamond", weight: "400 800", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t, lng } = await getT();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://warung-sumatra.pl"),
    alternates: { canonical: "/" },
    title: { default: t("meta.title"), template: "%s | Warung Sumatra" },
    description: t("meta.description"),
    openGraph: { title: t("meta.title"), description: t("meta.og"), images: ["/og-image-goreng.jpeg"], locale: lng === "id" ? "id_ID" : lng === "en" ? "en_GB" : "pl_PL", type: "website" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { t, lng, i18n } = await getT();
  return <html lang={lng} className={`${inter.variable} ${garamond.variable} ${jakarta.variable} scroll-pt-16`}><body className="min-h-screen [&_a:focus-visible]:outline-2 [&_button:focus-visible]:outline-2 [&_input:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-offset-4 bg-[#f7f5ef] text-[#192c24] antialiased font-[family-name:var(--font-inter)]"><a href="#main-content" className="sr-only z-50 rounded bg-[#f9f5e9] p-3 text-[#09291c] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t("a11y.skip")}</a><I18nProvider key={lng} language={lng} resources={getResources(i18n, ["common"], [...new Set([lng, "pl"])])} defaultNS="common" fallbackLng="pl" supportedLngs={["pl", "en", "id"]} i18nextOptions={{ keySeparator: false, interpolation: { escapeValue: false } }}>{children}</I18nProvider></body></html>;
}
