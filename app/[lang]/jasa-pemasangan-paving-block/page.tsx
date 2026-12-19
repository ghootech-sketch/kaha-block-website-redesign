import { isValidLocale, Locale } from "@/lib/dictionary";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { constructPageMetadata } from "@/lib/metadata";
import { INSTALLATION_DATA } from "@/lib/local-service-data";
import { INSTALLATION_SEO_EXPANSION } from "@/lib/service-seo-expansion";
import { BUSINESS_FACTS } from "@/lib/business-facts";
import { notFound } from "next/navigation";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import InstallationQuote from "@/components/InstallationQuote";
import {
  ChevronDown,
  Layers,
  HardHat,
  Ruler,
  ShieldCheck,
  MapPin,
  MessageSquare,
  ArrowRight,
  Wrench,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    return {};
  }
  return constructPageMetadata("jasaPemasangan", lang as Locale);
}

export default async function JasaPemasanganPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }
  const currentLang = lang as Locale;
  const isEn = currentLang === "en";
  const data = INSTALLATION_DATA[currentLang];
  const seo = INSTALLATION_SEO_EXPANSION[currentLang];

  const advantageIcons = [ShieldCheck, HardHat, Ruler, Layers];

  return (
    <>
      <JsonLd page="jasaPemasangan" lang={currentLang} />

      <PageHero
        variant="sales"
        compactMobile
        eyebrow={isEn ? "FACTORY-DIRECT INSTALLATION CONTRACTOR" : "KONTRAKTOR LANGSUNG PABRIK"}
        title={isEn ? data.h1 : "Jasa Pasang Paving Block di Jabodetabek"}
        description={isEn ? data.heroDesc : "Sudah punya paving? Minta upah pasang saja. Untuk borongan material dan pemasangan di Jakarta, Tangerang, Bekasi, Depok, atau Bogor, siapkan luas, lokasi, dan kondisi lahan."}
      >
        <div className="flex flex-wrap gap-3">
          <a id="installation-hero-whatsapp" href={getWhatsAppUrl("primary", "installation", currentLang)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center rounded-xl bg-[#166534] hover:bg-[#14532d] px-5 py-3 font-bold text-white focus-visible:ring-2 focus-visible:ring-white">
            {isEn ? "Ask installation cost on WhatsApp" : "Tanya Harga Borongan via WhatsApp"}
          </a>
          <a href="#estimasi-pemasangan" className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl bg-white px-5 py-3 font-bold text-[#166534] hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-white">
            {isEn ? "Estimate installation scope" : "Hitung Kebutuhan Pemasangan"}
          </a>
          <a href="#bukti-pemasangan" className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">
            {isEn ? "View installation documentation" : "Lihat Dokumentasi Pemasangan"}
          </a>
        </div>
        <p className="mt-3 text-sm text-slate-200">{BUSINESS_FACTS.operations.deliveryPolicy.freeDeliveryAndOffloading[currentLang]}</p>
      </PageHero>
      <section className="bg-white border-b border-stone-200 py-5 sm:py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-900">{isEn ? "Installation price per m²" : "Harga jasa pasang paving block & borongan per m²"}</h2>
          <p className="mt-2 text-sm text-slate-700">{isEn ? "Choose installation-only or supply and installation. Labour, preparation, compaction and other materials depend on site conditions. Published material starting price is separate." : "Biaya jasa pasang paving block per m² dihitung dari luas, akses, kondisi tanah, kebutuhan pemadatan, pasir alas, kanstin dan tenaga kerja. Pilih tenaga pasang saja atau borongan material dan pemasangan. Harga mulai Rp90.000/m² hanya untuk material paving, bukan tarif jasa pasang. Kirim foto lahan dan lokasi untuk rincian penawaran."}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-stone-200 p-3"><h3 className="font-semibold text-slate-900">{isEn ? "Labor only" : "Jasa pasang saja"}</h3><p className="mt-1 text-sm text-slate-700">{isEn ? "Already have paving blocks? Ask for a quotation separating labor, site preparation and supporting materials." : "Sudah punya paving block? Minta rincian upah tenaga pasang per m², persiapan lahan dan bahan pendukung. Konfirmasi apakah pemadatan dan finishing termasuk."}</p></div>
            <div className="rounded-lg border border-stone-200 p-3"><h3 className="font-semibold text-slate-900">{isEn ? "Material + installation" : "Borongan material + pasang"}</h3><p className="mt-1 text-sm text-slate-700">{isEn ? "Compare the material subtotal, installation scope and additional work before agreeing to the quote." : "Bandingkan subtotal material, jasa pemasangan dan pekerjaan tambahan sebelum menyetujui penawaran."}</p></div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              {image:"/images/projects/kaha-block-dokumentasi-24.webp", label:isEn?"Site preparation":"Persiapan lahan"},
              {image:"/images/projects/kaha-block-dokumentasi-03.webp", label:isEn?"Paving application":"Hasil pemasangan"}
            ].map(item => <figure key={item.image}><div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Image src={item.image} alt={item.label} fill sizes="(max-width: 640px) 46vw, 50vw" className="object-cover" /></div><figcaption className="mt-1 text-xs font-semibold text-slate-700">{item.label}</figcaption></figure>)}
          </div>
          <a id="installation-quick-quote-wa" href={getWhatsAppUrl("primary","installation",currentLang)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-12 items-center rounded-lg bg-[#166534] px-4 py-3 text-sm font-bold text-white">{isEn ? "Send site photo for quotation" : "Kirim Foto Lahan, Minta Penawaran WA"}</a>
        </div>
      </section>

      <section className="bg-white border-b border-stone-200/40 py-8 sm:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">{isEn ? "What to compare in an installation quotation" : "Checklist RAB sebelum menyetujui biaya pasang paving"}</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{isEn ? "Compare quotations using the same site area and separate paver quantities, labour, site preparation, bedding sand, compaction, curbs and finishing. Confirm which items are included per square metre and which are charged separately. If you already have the pavers, exclude their material subtotal." : "Untuk membandingkan penawaran, gunakan luas yang sama dan pisahkan volume material, upah pasang, persiapan tanah, pasir alas, pemadatan, kanstin dan finishing. Tanyakan pekerjaan mana yang termasuk harga per m², mana yang dihitung terpisah, serta akses penurunan barang. Jika paving sudah tersedia, keluarkan subtotal material paving dari RAB."}</p>
          <div className="mt-5 rounded-xl border border-stone-200 bg-white p-4 text-slate-800">
            <h3 className="font-bold">{isEn ? "What changes an installation quote?" : "Contoh menghitung kebutuhan jasa pasang konblok"}</h3>
            <p className="mt-2 text-sm leading-relaxed">{isEn ? "A 5 × 10 m driveway covers 50 m². For labour only, ask for the rate per m² and check whether removing old paving and levelling are included. For supply and installation, ask for separate material and labour totals." : "Carport 5 × 10 m memiliki luas 50 m². Untuk jasa pasang saja, kalikan 50 m² dengan upah per m² dari kontraktor. Cek apakah bongkar paving lama dan perataan sudah termasuk. Untuk borongan, minta rincian material dan upah secara terpisah."}</p>
            <p className="mt-2 text-sm leading-relaxed">{isEn ? "For narrow access, tell us how far the unloading point is from the project. For parking areas, include the types of vehicles expected." : "Jika akses sempit, sebutkan jarak dari titik bongkar ke lokasi pemasangan. Untuk area parkir, sertakan jenis kendaraan yang akan melintas."}</p>
            <a className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline" href="#estimasi-pemasangan">{isEn ? "Enter your site details" : "Isi luas dan kondisi lahan untuk estimasi"}</a>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href={"/" + currentLang + "/harga-paving-block#estimasi-material"} className="text-primary hover:underline">{isEn ? "Material price guide" : "Harga paving block per m²"}</Link>
            <Link href={"/" + currentLang + "/projects"} className="text-primary hover:underline">{isEn ? "Installation project documentation" : "Dokumentasi proyek pemasangan"}</Link>
            <a href={getWhatsAppUrl("primary", "installation", currentLang)} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{isEn ? "Request an installation quote" : "Minta estimasi jasa pasang"}</a>
          </div>
        </div>
      </section>

      <section id="estimasi-pemasangan" className="scroll-mt-28 bg-surface border-b border-stone-200/40 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <InstallationQuote lang={currentLang} />
        </div>
      </section>

      <section id="bukti-pemasangan" className="scroll-mt-28 bg-white border-b border-stone-200/40 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">{isEn ? "Paving installation documentation" : "Dokumentasi Jasa Pasang Paving Block"}</h2>
          <p className="mt-2 text-sm text-slate-600">{isEn ? "Original field documentation showing different work stages, not a single project." : "Foto dokumentasi lapangan Kaha Block dari tahapan pekerjaan yang berbeda, bukan rangkaian satu proyek."}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { image: "/images/projects/kaha-block-dokumentasi-24.webp", label: isEn ? "Site preparation before installation" : "Persiapan lahan sebelum pemasangan" },
              { image: "/images/projects/kaha-block-dokumentasi-03.webp", label: isEn ? "Completed paving application" : "Hasil aplikasi paving di lapangan" },
            ].map((item) => (
              <figure key={item.image} className="overflow-hidden rounded-xl border border-stone-200 bg-surface">
                <div className="relative aspect-[4/3]"><Image src={item.image} alt={item.label} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /></div>
                <figcaption className="p-3 text-sm font-semibold text-slate-800">{item.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href={"/" + currentLang + "/projects#case-studies-heading"} className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">{isEn ? "See more project documentation" : "Lihat dokumentasi proyek lainnya"} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href={"/" + currentLang + "/blog/jasa-pasang-paving-block-biaya-borongan-checklist-proyek"} className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">{isEn ? "Installation quotation and project checklist" : "Panduan borongan pasang paving block & checklist proyek"} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* Overview & Key Advantages Grid */}
      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.advantagesTitle}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              {data.advantagesIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {data.advantages.map((item, idx) => {
              const IconComp = advantageIcons[idx % advantageIcons.length];
              return (
                <ScrollReveal key={idx} delay={0.05 * idx} className="h-full">
                  <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 h-full flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                        <IconComp className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contractor Focus Banner */}
      {data.contractorSectionTitle && (
        <section className="bg-white border-b border-stone-200/40 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-surface border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <HardHat className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                {data.contractorSectionTitle}
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              {data.contractorSectionDesc}
            </p>
          </div>
        </section>
      )}


      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent font-heading">
              {isEn ? "INSTALLER • CONTRACTOR • TURNKEY" : "JASA PASANG • BORONGAN • KONTRAKTOR"}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.introTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {seo.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={"/" + currentLang + "/harga-paving-block"}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary transition-colors"
              >
                {isEn ? "Price & Installation Cost" : "Harga Material & Biaya Pasang"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
              <Link
                href={"/" + currentLang + "/products"}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary transition-colors"
              >
                {isEn ? "Paving Product Catalog" : "Katalog Paving Block"}
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.intentTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{seo.intentIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {seo.intentCards.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.035} className="h-full">
                <article className="h-full bg-surface border border-slate-200 rounded-xl p-6">
                  <HardHat className="w-5 h-5 text-primary mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2B-INSTALLATION. ESTIMASI BIAYA PASANG PAVING BLOCK PER METER 2026 (Answer-First)
         ========================================================================= */}
      <section className="bg-white py-16 sm:py-20 border-b border-stone-200/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-8">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight mb-4">
                {isEn
                  ? "2026 Paving Block Installation Cost Estimation Guide"
                  : "Estimasi Biaya Pemasangan Paving Block per m² 2026"}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed">
                {isEn
                  ? "Paving block installation cost per square meter in 2026 varies by site preparation, sub-base requirements, paving model, total area, access, and project location. Material pricing and installation labor are calculated separately unless combined in one project quotation."
                  : "Biaya pemasangan paving block per m² pada 2026 menyesuaikan persiapan lahan, kebutuhan sub-base, tipe paving, luas area, akses lokasi, dan wilayah proyek. Harga material dan biaya jasa pemasangan dihitung terpisah kecuali digabungkan dalam satu penawaran proyek."}
              </p>
            </div>

            <div className="bg-surface p-6 sm:p-8 rounded-xl border border-slate-200/80">
              <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900 mb-3">
                {isEn
                  ? "How much does paving block installation cost per square meter in 2026?"
                  : "Berapa estimasi biaya pemasangan paving block per m² pada 2026?"}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-sans leading-relaxed mb-4">
                {isEn
                  ? "The actual installation cost is highly customized because it depends on several distinct physical factors:"
                  : "Biaya pemasangan riil bersifat sangat kustom karena dipengaruhi oleh beberapa faktor kondisi fisik berikut:"}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{isEn ? "Total Area Size & Installation Volume (m²)" : "Luas Area & Volume Pemasangan (m²)"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{isEn ? "Subgrade Soil Condition & Compaction Requirements" : "Kondisi Tanah Dasar & Kebutuhan Pemadatan"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{isEn ? "Use of Bedding Sand (Pasir Abu Batu) & Edge Curb (Kanstein)" : "Penggunaan Pasir Abu Batu & Kanstein Pengunci"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{isEn ? "Paving Pattern & Project Site Access" : "Pola Pemasangan & Akses Lokasi Proyek"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{isEn ? "Paving Block Specifications (model, thickness, and concrete grade K-250/K-300/K-400)" : "Jenis / Spesifikasi Paving (model, ketebalan, dan mutu beton K-250/K-300/K-400)"}</span>
                </li>
              </ul>
            </div>

            {/* Direct Pricing & Project Estimate CTA Card */}
            <div className="bg-dark text-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-stone-800 shadow-md text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent font-heading block mb-2">
                {isEn ? "PROJECT ESTIMATE & PRICING" : "ESTIMASI PROYEK & HARGA"}
              </span>
              <h3 className="text-2xl sm:text-3xl font-light font-heading text-white tracking-tight mb-3">
                {isEn
                  ? "Installation Cost Is Quoted Based on Project Conditions"
                  : "Biaya Jasa Pemasangan Disesuaikan Kondisi Proyek"}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto mb-8">
                {isEn
                  ? `Paving block material starts from ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.en}*. Direct factory supply includes free delivery & offloading across Greater Jakarta. Send the location, estimated area, and site condition for a materials-only or materials + installation quotation.`
                  : `Harga material paving block tersedia mulai ${BUSINESS_FACTS.pricing.materialStartingPriceDisplay.id}*. Pasokan langsung pabrik mencakup gratis pengiriman & penurunan untuk Jabodetabek. Kirim lokasi, luas area, dan kondisi lahan untuk estimasi material saja atau paket material + pemasangan.`}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-4">
                <a
                  href={getWhatsAppUrl("primary", "project-estimate", currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-heading tracking-wide uppercase min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                  <span>{isEn ? "Estimate Materials + Installation" : "Estimasi Material + Pasang"}</span>
                </a>
                <a
                  href={getWhatsAppUrl("secondary", "pricing", currentLang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-white/5 text-white px-7 py-3.5 rounded-xl font-bold text-sm border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white font-heading tracking-wide uppercase min-h-[44px]"
                >
                  <Phone className="w-4 h-4 mr-2 text-accent" aria-hidden="true" />
                  <span>{isEn ? "Check Price for My Project" : "Cek Harga Sesuai Luas Proyek"}</span>
                </a>
              </div>
              <p className="text-xs text-slate-400 font-sans italic max-w-xl mx-auto">
                {isEn
                  ? `*${BUSINESS_FACTS.pricing.scope.en}`
                  : `*${BUSINESS_FACTS.pricing.scope.id}`}
              </p>
              <Link
                href={"/" + currentLang + "/harga-paving-block"}
                className="mt-4 inline-flex items-center text-sm font-bold text-accent hover:text-white transition-colors"
              >
                <span>{isEn ? "Price per m², Unit & Installation Guide" : "Panduan Harga per m², Satuan & Biaya Pasang"}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>


      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.costTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{seo.costIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {seo.costFactors.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.035} className="h-full">
                <article className="h-full bg-white border border-slate-200 rounded-xl p-6">
                  <Ruler className="w-5 h-5 text-accent mb-3" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scope of Work */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent block mb-2 font-heading">
              {isEn ? "Scope of Services" : "Cakupan Pekerjaan"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.scopeTitle}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              {data.scopeIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.scopes.map((scopeItem, idx) => (
              <ScrollReveal key={idx} delay={0.05 * idx} className="h-full">
                <div className="bg-surface border border-slate-200 rounded-xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                      <Wrench className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                      {scopeItem.title}
                    </h3>
                    <p className="text-slate-600 text-sm font-sans leading-relaxed">
                      {scopeItem.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {seo.projectTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{seo.projectIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {seo.projectCards.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.04} className="h-full">
                <article className="h-full bg-surface border border-slate-200 rounded-xl p-6">
                  <Wrench className="w-5 h-5 text-primary mb-3" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow & Process Steps */}
      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-2 font-heading">
              {isEn ? "Standard Operating Procedure" : "Prosedur Pemasangan Lapangan"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.workflowTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {data.workflowSteps.map((step, idx) => (
              <ScrollReveal key={idx} delay={0.05 * idx} className="h-full">
                <div className="bg-white border border-slate-200 rounded-xl p-6 h-full flex flex-col relative shadow-xs">
                  <span className="text-3xl font-black font-heading text-primary/20 mb-3 block">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold font-heading text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material Options & Business Facts */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <ScrollReveal className="bg-surface border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                <Layers className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight mb-3">
                {data.materialsTitle}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed mb-6">
                {data.materialsDesc}
              </p>
              <Link
                href={`/${currentLang}/products`}
                className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline min-h-[44px]"
              >
                <span>{isEn ? "View Product Specifications" : "Lihat Spesifikasi Produk"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal className="bg-surface border border-slate-200 rounded-2xl p-6 sm:p-8" delay={0.05}>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight mb-6">
                {data.trustTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.trustFacts.map((fact) => (
                  <div key={fact.label} className="bg-white border border-slate-200 rounded-xl p-4">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">
                      {fact.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-900">{fact.value}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Regional Service Coverage Links */}
      <section className="bg-white border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent block mb-2 font-heading">
              {isEn ? "Service Coverage" : "Cakupan Wilayah Layanan"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {data.coverageTitle}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              {data.coverageDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {data.regionalLinks.map((linkItem) => (
              <Link
                key={linkItem.slug}
                href={`/${currentLang}/area-layanan/${linkItem.slug}`}
                className="bg-surface border border-slate-200 hover:border-primary rounded-xl p-5 block transition-all duration-200 hover:shadow-md group min-h-[44px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-primary transition-colors">
                    {linkItem.name}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                  {linkItem.desc}
                </p>
                <div className="flex items-center text-xs font-bold text-primary gap-1">
                  <span>{isEn ? "View Regional Info" : "Lihat Info Area"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-surface border-b border-stone-200/40 py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              {isEn
                ? "Frequently Asked Questions About Paving Installation"
                : "Pertanyaan Umum Jasa Pemasangan Paving Block"}
            </h2>
          </div>

          <div className="space-y-4">
            {data.faqs.map((item, idx) => (
              <details
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-6 group [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold font-heading text-slate-900 text-base sm:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm min-h-[44px]">
                  <span>{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-slate-600 text-sm sm:text-base font-sans leading-relaxed border-t border-slate-100 pt-4">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact / Consultation CTA */}
      <section className="bg-primary text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold font-heading tracking-tight mb-4">
            {data.ctaHeading}
          </h2>
          <p className="text-slate-200 text-sm sm:text-lg max-w-2xl mx-auto mb-8 font-sans leading-relaxed">
            {data.ctaDesc}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppUrl("primary", "installation", currentLang)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-slate-900 font-bold px-7 py-3.5 rounded-xl inline-flex items-center gap-2.5 transition-colors text-sm sm:text-base shadow-sm min-h-[44px]"
            >
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
              <span>
                {isEn ? "Estimate Materials + Installation" : "Estimasi Material + Pasang"}
              </span>
            </a>
            <Link
              href={`/${currentLang}/contact`}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl inline-flex items-center gap-2 transition-colors text-sm sm:text-base border border-white/20 min-h-[44px]"
            >
              <span>{isEn ? "View Contact Options" : "Lihat Kontak Lengkap"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
