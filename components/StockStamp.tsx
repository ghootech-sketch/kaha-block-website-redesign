import type { Locale } from "@/lib/dictionary";

export default function StockStamp({ lang }: { lang: Locale }) {
  return (
    <span className="pointer-events-none absolute bottom-4 left-3 z-10 -rotate-6 rounded border-4 border-double border-white bg-red-800 px-2.5 py-1 text-xs font-extrabold tracking-wider text-white shadow-md sm:text-sm">
      {lang === "en" ? "OUT OF STOCK" : "STOK HABIS"}
    </span>
  );
}
