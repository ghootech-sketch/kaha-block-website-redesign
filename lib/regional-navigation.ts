import type { RegionalSlug } from "@/lib/local-service-data";

export const REGIONAL_SUBAREA_IDS: Record<RegionalSlug, readonly string[]> = {
  jakarta: ["jakarta-selatan", "jakarta-timur", "jakarta-barat", "jakarta-utara", "jakarta-pusat"],
  tangerang: ["kabupaten-tangerang", "kota-tangerang", "tangerang-selatan"],
  bekasi: ["kota-bekasi", "kabupaten-bekasi"],
  depok: ["kota-depok"],
  bogor: ["kota-bogor", "kabupaten-bogor"],
};
