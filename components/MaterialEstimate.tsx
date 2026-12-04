"use client";

import { useState } from "react";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import { appendWebsiteSourceMarker } from "@/lib/whatsapp-constants";
import type { Locale } from "@/lib/dictionary";
import { MessageSquare } from "lucide-react";

export default function MaterialEstimate({ lang }: { lang: Locale }) {
  const en = lang === "en";
  const [area, setArea] = useState("50");
  const [location, setLocation] = useState("");
  const [model, setModel] = useState("");
  const [specification, setSpecification] = useState("");
  const [scope, setScope] = useState(en ? "Material only" : "Material saja");
  const size = Number(area);
  const valid = area.trim() !== "" && Number.isFinite(size) && size > 0 && Number.isFinite(size * BUSINESS_FACTS.pricing.materialStartingPricePerM2);
  const format = (value: number) => "Rp" + new Intl.NumberFormat(en ? "en-US" : "id-ID", { maximumFractionDigits: 0 }).format(value);
  const total = valid ? format(size * BUSINESS_FACTS.pricing.materialStartingPricePerM2) : "—";
  const message = en
    ? ["Hello Kaha Block, please quote paving blocks for my project.", "Area: " + area + " m²", "Location: " + (location.trim() || "To be confirmed"), "Model: " + (model || "Please advise"), "Thickness / grade: " + (specification.trim() || "Please advise"), "Scope: " + scope]
    : ["Halo Kaha Block, saya ingin meminta penawaran paving block.", "Luas: " + area + " m²", "Lokasi: " + (location.trim() || "Menyusul"), "Model: " + (model || "Mohon rekomendasi"), "Tebal / mutu: " + (specification.trim() || "Mohon rekomendasi"), "Kebutuhan: " + scope];
  const href = BUSINESS_FACTS.contact.whatsappPrimaryBaseUrl + "?text=" + encodeURIComponent(appendWebsiteSourceMarker(message.join("\n"), lang));
  const field = "w-full min-w-0 min-h-12 rounded-lg border border-stone-300 bg-white p-3 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-primary";
  return (
    <div id="estimasi-material" className="scroll-mt-28 rounded-2xl border border-slate-200 bg-surface p-4 sm:p-7">
      <h2 className="text-xl font-bold font-heading text-slate-900">{en ? "Paving block material cost calculator" : "Kalkulator Harga Paving Block per Meter Persegi"}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{en ? "Enter the area to calculate an illustrative material budget using our published starting price." : "Masukkan luas area untuk menghitung ilustrasi anggaran material berdasarkan harga mulai pabrik."} {BUSINESS_FACTS.pricing.materialStartingPriceDisplay[lang]}.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-slate-800">{en ? "Area (m²)" : "Luas area (m²)"}<input className={field} type="number" min="0.01" step="any" value={area} onChange={e => setArea(e.target.value)} /></label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">{en ? "Project location (optional)" : "Lokasi proyek (opsional)"}<input className={field} value={location} maxLength={100} onChange={e => setLocation(e.target.value)} placeholder={en ? "City / district" : "Kota / kecamatan"} /></label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">{en ? "Paver model" : "Model paving"}<select className={field} value={model} onChange={e => setModel(e.target.value)}><option value="">{en ? "Not decided" : "Belum menentukan"}</option>{["Truepave","Half / Tahu","Hexagonal","Ubin","Topi Uskup"].map(v => <option key={v}>{v}</option>)}</select></label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800">{en ? "Project scope" : "Kebutuhan proyek"}<select className={field} value={scope} onChange={e => setScope(e.target.value)}><option>{en ? "Material only" : "Material saja"}</option><option>{en ? "Material + installation" : "Material + pemasangan"}</option></select></label>
        <label className="grid gap-1 text-sm font-semibold text-slate-800 sm:col-span-2">{en ? "Thickness / grade (optional)" : "Ketebalan / mutu beton (opsional)"}<input className={field} value={specification} maxLength={100} onChange={e => setSpecification(e.target.value)} placeholder={en ? "Example: 6 cm, K-300; subject to model availability" : "Contoh: 6 cm, K-300; sesuai ketersediaan model"} /></label>
      </div>
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4" aria-live="polite">
        <p className="text-sm text-slate-600">{en ? "Illustrative material budget" : "Ilustrasi anggaran material"}</p>
        <p className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 break-words">{total}</p>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">{en ? "Not a binding offer. Actual model, grade, thickness, quantity and availability may change the final price. Labor, base preparation, waste allowance and other materials are not included." : "Bukan penawaran pasti. Model, mutu, ketebalan, jumlah dan ketersediaan menentukan harga akhir. Belum termasuk tenaga pasang, persiapan lahan, cadangan potongan dan material tambahan."}</p>
      </div>
      {valid ? <a id="price-estimate-whatsapp" href={href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-3 text-sm font-bold text-white hover:bg-[#14532d] focus-visible:ring-2 focus-visible:ring-primary"><MessageSquare className="h-4 w-4" aria-hidden="true"/>{en ? "Request an actual quote" : "Minta Penawaran Harga Aktual"}</a> : <p className="mt-3 text-sm text-slate-600">{en ? "Enter a valid area to request a quotation." : "Masukkan luas yang valid untuk meminta penawaran."}</p>}
    </div>
  );
}
