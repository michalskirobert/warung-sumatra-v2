import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "../public/fonts/inter-variable.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const garamond = localFont({ src: "../public/fonts/eb-garamond.ttf", variable: "--font-eb-garamond", weight: "400 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://warung-sumatra.pl"),
  alternates: { canonical: "/" },
  title: {
    default: "Warung Sumatra — kuchnia indonezyjska w Poznaniu",
    template: "%s | Warung Sumatra",
  },
  description:
    "Odkryj smaki Sumatry. Poznaj menu Warung Sumatra i odwiedź nas w Poznaniu.",
  openGraph: {
    title: "Warung Sumatra — kuchnia indonezyjska w Poznaniu",
    description: "Mała podróż na wielką wyspę. Odkryj smaki Sumatry.",
    images: ["/og-image-goreng.jpeg"],
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl" className={`${inter.variable} ${garamond.variable} scroll-pt-16 motion-safe:scroll-smooth`}><body className="min-h-screen [&_a:focus-visible]:outline-2 [&_button:focus-visible]:outline-2 [&_input:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-offset-4 bg-[#f9f5e9] text-[#17251d] antialiased font-[family-name:var(--font-inter)]"><a href="#main-content" className="sr-only z-50 rounded bg-[#f9f5e9] p-3 text-[#09291c] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Przejdź do treści</a>{children}</body></html>;
}
