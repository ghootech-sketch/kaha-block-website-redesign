/**
 * Centralized Single Source of Truth for Kaha Block Business Facts
 * All entity data, addresses, contacts, and operational facts must reference this file.
 */

import { SITE_URL } from "./site-config";
import { appendWebsiteSourceMarker } from "./whatsapp-constants";

const defaultConsultationMessageId = appendWebsiteSourceMarker(
  "Halo Kaha Block, saya ingin konsultasi kebutuhan paving block.",
  "id"
);
const defaultConsultationMessageEn = appendWebsiteSourceMarker(
  "Hello Kaha Block, I would like to consult on paving block requirements.",
  "en"
);

export const BUSINESS_FACTS = {
  brandName: "Kaha Block",
  legalName: "PT Kaha Sukses Mandiri",
  owner: { name: "Richard Putasoit", role: "Owner Kaha Block" },
  foundingYear: 2015,
  foundingDate: "2015",
  domain: SITE_URL,

  // Public commercial facts
  pricing: {
    materialStartingPricePerM2: 90000,
    materialStartingPriceDisplay: {
      id: "Rp90.000/m²",
      en: "Rp90,000/m²",
    },
    scope: {
      id: "Harga mulai berlaku untuk material paving block; biaya pemasangan dihitung terpisah berdasarkan kondisi lapangan dan lingkup pekerjaan.",
      en: "The starting price applies to paving block material; installation is quoted separately based on site conditions and scope of work.",
    },
  },

  // Factory & Office Physical Location
  address: {
    street: "Jl. Cibadak No.7, Suradita",
    locality: "Cisauk",
    city: "Kabupaten Tangerang",
    cityEn: "Tangerang Regency",
    region: "Banten",
    postalCode: "15343",
    country: "Indonesia",
    countryCode: "ID",
    formatted: "Jl. Cibadak No.7, Suradita, Kec. Cisauk, Kabupaten Tangerang, Banten 15343",
    formattedEn: "Jl. Cibadak No.7, Suradita, Cisauk, Tangerang Regency, Banten 15343",
  },

  // Google Business Profile pin and canonical Maps listing reference
  geo: {
    latitude: -6.3594055,
    longitude: 106.6427464,
  },
  maps: {
    googleMapsUrl: "https://maps.google.com/maps?cid=18157894041875342625",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.2738484247357!2d106.64021975454531!3d-6.358589787390475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e46e589e68b5%3A0xfbfdcc6d2b296521!2sPaving%20Block%20Kaha!5e0!3m2!1sid!2sid!4v1788076236518!5m2!1sid!2sid",
  },

  // Contact Channels
  contact: {
    primaryPhoneDisplay: "0855 889 3030",
    primaryPhoneE164: "+628558893030",
    secondaryPhoneDisplay: "0813 1894 8968",
    secondaryPhoneE164: "+6281318948968",
    altPhoneDisplay: "0813 1894 8968",
    altPhoneE164: "+6281318948968",
    email: "kahablock400@gmail.com",
    // Compatibility for existing code
    whatsappUrl: `https://wa.me/628558893030?text=${encodeURIComponent(defaultConsultationMessageId)}`,
    
    // Official WhatsApp contacts with consistent prefilled message
    whatsappConsultationMessage: defaultConsultationMessageId,
    whatsappConsultationMessageEn: defaultConsultationMessageEn,
    whatsappPrimaryDisplay: "0855 889 3030",
    whatsappPrimaryE164: "+628558893030",
    whatsappPrimaryBaseUrl: "https://wa.me/628558893030",
    whatsappPrimaryUrl: `https://wa.me/628558893030?text=${encodeURIComponent(defaultConsultationMessageId)}`,
    whatsappPrimaryUrlEn: `https://wa.me/628558893030?text=${encodeURIComponent(defaultConsultationMessageEn)}`,

    whatsappSecondaryDisplay: "0813 1894 8968",
    whatsappSecondaryE164: "+6281318948968",
    whatsappSecondaryBaseUrl: "https://wa.me/6281318948968",
    whatsappSecondaryUrl: `https://wa.me/6281318948968?text=${encodeURIComponent(defaultConsultationMessageId)}`,
    whatsappSecondaryUrlEn: `https://wa.me/6281318948968?text=${encodeURIComponent(defaultConsultationMessageEn)}`,
  },

  // Purchase terms supplied by the business representative, 2026-11-27.
  purchaseTerms: {
    minimumOrder: {
      id: "Minimum pemesanan fleksibel, dapat didiskusikan sesuai kebutuhan.",
      en: "Minimum order quantities can be discussed according to your requirements.",
    },
    deliveryTiming: {
      id: "Pengiriman bisa di hari yang sama atau keesokan hari, menyesuaikan stok, lokasi dan jadwal.",
      en: "Same-day or next-day delivery may be available, subject to stock, location and scheduling.",
    },
    payment: {
      id: "DP atau tunai saat barang diterima, sesuai kesepakatan.",
      en: "Down payment or cash on delivery, subject to agreement.",
    },
    testedQuality: {
      id: "Mutu beton telah diuji. Hasil uji mutu tersedia atas permintaan.",
      en: "Concrete quality has been tested. Test results are available on request.",
    },
  },

  // Operational & Production Metrics (Verified First-Party Data)
  operations: {
    facilityAreaM2: 9080,
    facilityAreaDisplay: "9.080 m²",
    serviceArea: {
      id: "Jabodetabek",
      en: "Greater Jakarta (Jabodetabek)",
    },
    deliveryPolicy: {
      freeDeliveryAndOffloading: {
        id: "Gratis pengiriman dan penurunan barang khusus wilayah Jabodetabek.",
        en: "Free delivery and material offloading are available only within Greater Jakarta (Jabodetabek).",
      },
    },
    machineryType: {
      id: "Mesin full otomatis hidrolik",
      en: "Fully automated hydraulic block machines",
    },
    concreteGrades: {
      id: "Pilihan mutu beton K-250, K-300, dan K-400",
      en: "Concrete grade options K-250, K-300, and K-400",
    },
    rawMaterials: {
      id: "Semen curah Holcim Dynamix, semen zak SCG, abu batu Bravo Cilegon, pasir Bangka",
      en: "Holcim Dynamix bulk cement, SCG bag cement, Bravo Cilegon stone dust, Bangka sand",
    },
  },

  // Verified Online Profiles
  social: {
    instagram: "https://www.instagram.com/kahablock/",
    facebook: "https://www.facebook.com/richardkahablock.id",
    youtube: "https://www.youtube.com/@RichardKahaBlockOfficial",
    tiktok: "https://www.tiktok.com/@kahablocksuksesmandiri",
    facebookProfileText: "Richard Kahablock id",
  },
} as const;

export type BusinessFacts = typeof BUSINESS_FACTS;
