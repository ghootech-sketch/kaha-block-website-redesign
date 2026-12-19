import LeadConsent from '@/components/LeadConsent';
import "../globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { dictionaries, Locale, isValidLocale } from "@/lib/dictionary";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";

const FloatingWhatsApp = dynamic(() => import("@/components/FloatingWhatsApp"), {
  ssr: true,
});
import { Analytics } from "@vercel/analytics/next";
import GoogleAdsTag from "@/components/GoogleAdsTag";
import Script from "next/script";
import { googleMeasurementBootstrap } from "@/lib/google-measurement-bootstrap";

export const metadata: Metadata = {
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

const poppins = localFont({
  src: [
    { path: "../fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const montserrat = localFont({
  src: "../fonts/montserrat-wght.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: "id" }, { lang: "en" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const currentLang = lang as Locale;
  const navDictionary = dictionaries[currentLang].nav;

  return (
    <html
      lang={currentLang}
      className={`${poppins.variable} ${montserrat.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-surface font-sans text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-surface focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          {currentLang === "en" ? "Skip to content" : "Lewati ke konten"}
        </a>
        <Navbar lang={currentLang} nav={navDictionary} />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer lang={currentLang} />
        <LeadConsent brand="KB" lang={currentLang} />
        <FloatingWhatsApp lang={currentLang} />
        <Analytics />
        <Script id="kaha-measurement-bootstrap" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: googleMeasurementBootstrap }} />
        <GoogleAdsTag />
      </body>
    </html>
  );
}
