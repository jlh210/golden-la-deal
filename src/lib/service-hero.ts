/**
 * Per-page hero image and the "Service Needed" value the quick intake starts
 * on. Keyed by route path. Pages not listed here keep their plain hero.
 * `service` must be one of serviceTopics (src/lib/services.ts).
 */
export type ServiceHero = {
  image: string;
  alt: string;
  /** Pre-selected "Service Needed". Omit to let the visitor pick. */
  service?: string;
  /**
   * Heading of the hero lead form. Also written to the sheet's Source column,
   * so it is what tells the team which page a lead came from.
   */
  formTitle?: string;
  /** The page already has its own lead form lower down; do not add a second. */
  formBelow?: boolean;
};

const img = {
  leasing: {
    image: "/images/home/svc-leasing.webp",
    alt: "Empty second-generation restaurant space with brick walls and large windows",
  },
  consulting: {
    image: "/images/home/svc-consulting.webp",
    alt: "Laptop and restaurant floor plan on a booth table",
  },
  bar: {
    image: "/images/home/svc-licensing.webp",
    alt: "Wine and beer glasses on a restaurant bar counter",
  },
  cellar: {
    image: "/images/home/svc-cellar.webp",
    alt: "Restaurant wine and bottle display wall lit by warm spotlights",
  },
  kitchen: {
    image: "/images/home/svc-permitting.webp",
    alt: "Clean commercial restaurant kitchen with stainless steel prep tables and range hood",
  },
  inspection: {
    image: "/images/home/svc-inspection.webp",
    alt: "Spotless restaurant prep station with an inspection clipboard",
  },
  paperwork: {
    image: "/images/home/consult-desk.webp",
    alt: "Business license and permit paperwork on a desk with a phone and coffee",
  },
  dining: {
    image: "/images/home/dining-room.webp",
    alt: "Restaurant dining room with leather booths, warm wood tables and brass lighting",
  },
};

export const serviceHeroes: Record<string, ServiceHero> = {
  "/services": { ...img.dining, formTitle: "Services Page Inquiry" },
  "/buy-a-restaurant": {
    ...img.dining,
    service: "Buying a restaurant",
    formTitle: "Buy a Restaurant Inquiry",
  },
  "/sell-your-restaurant": {
    ...img.dining,
    service: "Selling my restaurant",
    formTitle: "Sell Your Restaurant Inquiry",
  },
  "/restaurant-consulting": {
    ...img.consulting,
    service: "Restaurant advisory",
    formTitle: "Restaurant Consulting Inquiry",
  },
  "/restaurant-leasing": {
    ...img.leasing,
    service: "Leasing vacant restaurant",
    formTitle: "Restaurant Leasing Inquiry",
  },
  "/leasing-vacant-restaurants": {
    ...img.leasing,
    service: "Leasing vacant restaurant",
    formBelow: true,
  },
  "/assignments-rent-abatement": {
    ...img.paperwork,
    service: "Lease assignment / rent abatement",
    formTitle: "Lease Assignment Inquiry",
  },
  "/off-market-sourcing": {
    ...img.leasing,
    service: "Search off-market restaurant",
    formTitle: "Off-Market Sourcing Inquiry",
  },
  "/search-door-knocking": {
    ...img.dining,
    service: "Search off-market restaurant",
    formBelow: true,
  },
  "/licensing-and-permits": {
    ...img.paperwork,
    service: "Alcohol licensing (Type 41 / 47)",
    formTitle: "Licensing and Permits Inquiry",
  },
  "/alcohol-licensing": {
    ...img.bar,
    service: "Alcohol licensing (Type 41 / 47)",
    formTitle: "Alcohol Licensing Inquiry",
  },
  "/health-permitting": {
    ...img.kitchen,
    service: "Health Dept permitting / plan check",
    formTitle: "Health Permitting Inquiry",
  },
  "/restaurant-equipment-review": {
    ...img.kitchen,
    service: "Health Dept permitting / plan check",
    formTitle: "Equipment Review Inquiry",
  },
  "/health-inspection": {
    ...img.inspection,
    service: "Health department / inspection",
    formTitle: "Health Inspection Inquiry",
  },
  "/vermin-inspections": {
    ...img.inspection,
    service: "Vermin / compliance inspection",
    formTitle: "Vermin Inspection Inquiry",
  },
  "/grandfather-protection": {
    ...img.cellar,
    service: "Grandfather protection question",
    formTitle: "Grandfather Protection Inquiry",
  },
  "/business-investigations": {
    ...img.consulting,
    service: "Pre-purchase business investigation",
    formTitle: "Business Investigation Inquiry",
  },
  "/buyer-tenant-resolutions": {
    ...img.consulting,
    service: "Buyer / tenant resolution (deal stuck)",
    formTitle: "Buyer / Tenant Resolution Inquiry",
  },
  "/commercial-property-management": {
    ...img.leasing,
    service: "Commercial property management",
    formBelow: true,
  },
  "/e2-visa-europe": { ...img.paperwork, service: "E-2 visa (Europe)", formBelow: true },
};

export function serviceHeroFor(pathname: string): ServiceHero | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return serviceHeroes[path];
}
