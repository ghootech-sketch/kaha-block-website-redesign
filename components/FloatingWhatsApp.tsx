"use client";

import { usePathname } from "next/navigation";
import { Locale } from "@/lib/dictionary";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  lang: Locale;
}

export default function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const pathname = usePathname();
  const isLanding = /^\/(id|en)\/(products|harga-paving-block|paving-block-warna|jasa-pemasangan-paving-block)\/?$/.test(pathname);
  const isInstallation = /\/jasa-pemasangan-paving-block\/?$/.test(pathname);
  const isColors = /\/paving-block-warna\/?$/.test(pathname);
  const whatsappUrl = getWhatsAppUrl("primary", isInstallation ? "installation" : isColors ? "colors" : "quick-quote", lang);
  const ariaLabel =
    lang === "en"
      ? "Chat with Kaha Block on WhatsApp"
      : "Chat dengan Kaha Block via WhatsApp";
  const label = lang === "en" ? "Check Price & Stock" : "Cek Harga & Stok";

  return (
    <>
    {isLanding && <div aria-hidden="true" className="h-24 md:h-0" />}
    <aside
      aria-label="Floating WhatsApp"
      className={isLanding ? "fixed z-40 left-3 right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] md:left-auto md:right-6 md:bottom-6 pointer-events-auto" : "fixed z-40 right-4 sm:right-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] pointer-events-auto"}
    >
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`group relative flex items-center justify-center ${isLanding ? "gap-2 bg-[#166534] hover:bg-[#14532d] active:bg-[#14532d] !px-5" : "bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1da850]"} text-white rounded-full shadow-lg shadow-black/20 hover:shadow-xl transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 h-[58px] sm:h-[64px] min-w-[58px] sm:min-w-[64px] px-3.5 sm:px-4 hover:pl-5 focus-visible:pl-5`}
      >
        <span
          className={isLanding ? "text-sm font-bold" : "hidden md:inline-block overflow-hidden whitespace-nowrap text-sm font-semibold max-w-0 opacity-0 transition-all duration-300 ease-out group-hover:max-w-xs group-hover:opacity-100 group-hover:mr-2.5 group-focus-visible:max-w-xs group-focus-visible:opacity-100 group-focus-visible:mr-2.5"}
          aria-hidden="true"
        >
          {isInstallation ? (lang === "en" ? "Ask Installation Cost" : "Tanya Biaya Pasang via WA") : isColors ? (lang === "en" ? "Check Color & Price" : "Cek Warna & Harga via WA") : isLanding ? (lang === "en" ? "Check Price on WhatsApp" : "Cek Harga via WhatsApp") : label}
        </span>
        <svg
          className="w-8 h-8 sm:w-9 sm:h-9 fill-current flex-shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </aside>
    </>
  );
}
