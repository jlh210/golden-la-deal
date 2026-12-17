import santaMonica1 from "@/assets/santa-monica-1.png";
import santaMonica2 from "@/assets/santa-monica-2.png";
import restaurantFullyEquipped1 from "@/assets/restaurant-fully-equipped-1.jpeg";
import restaurantFullyEquipped2 from "@/assets/restaurant-fully-equipped-2.jpeg";
import restaurantFullyEquipped3 from "@/assets/restaurant-fully-equipped-3.jpeg";
import restaurantFullyEquipped4 from "@/assets/restaurant-fully-equipped-4.jpeg";
import coffeeShopAssetSale1 from "@/assets/coffee-shop-asset-sale-1.webp";
import coffeeCafeRestaurantCombined1 from "@/assets/coffee-cafe-restaurant-combined-1.webp";
import glendaleMediterranean1 from "@/assets/glendale-mediterranean-1.jpeg";
import glendaleMediterranean2 from "@/assets/glendale-mediterranean-2.jpeg";
import glendaleMediterranean3 from "@/assets/glendale-mediterranean-3.jpeg";
import glendaleMediterranean4 from "@/assets/glendale-mediterranean-4.jpeg";
import ixlbDimSumWestwood2 from "@/assets/ixlb-dim-sum-westwood-2.jpeg";
import ixlbDimSumWestwood3 from "@/assets/ixlb-dim-sum-westwood-3.jpg";
import ixlbDimSumWestwood4 from "@/assets/ixlb-dim-sum-westwood-4.jpg";
import ixlbDimSumWestwood5 from "@/assets/ixlb-dim-sum-westwood-5.jpeg";

export type SaleType =
  | "Business Sale"
  | "Asset Sale"
  | "Real Estate"
  | "Real Estate For Sale"
  | "Medical / Dental";

export type ListingSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type Listing = {
  id: string;
  slug: string;
  type: SaleType;
  title: string;
  location: string;
  coords?: [number, number]; // [lat, lng]
  price?: string;
  /** Numeric public asking price for structured data; omit when the page shows a range. */
  offerPrice?: number;
  /** Lease listings use LeaseOut rather than a sale offer in structured data. */
  offerType?: "sale" | "lease";
  priceNote?: string;
  sqft?: string;
  leaseType: string;
  features: string[];
  images?: string[];
  badge?: string;
  description?: string;
  longDescription?: string[];
  sections?: ListingSection[];
};

export const listings: Listing[] = [
  {
    id: "R-009",
    slug: "ixlb-dim-sum-eats-chinese-pick-up-kitchen-asset-sale",
    type: "Asset Sale",
    title: "Ixlb Dim Sum Eats Chinese “Pick Up” Kitchen",
    location: "Westwood Village, Los Angeles, CA — next to UCLA",
    price: "$305,000",
    offerPrice: 305000,
    priceNote: "Asset Sale · Listed For Sale",
    leaseType: "Dim Sum Chinese Kitchen · Fully equipped",
    badge: "Asset Sale",
    description:
      "A Fully Equipped dim sum Chinese kitchen in the heart of Westwood Village, ready for your vision. Top Cook-Line, Large Hoods for cooking dim sum Chinese dishes. Newly Built to High Standards. Full Front Patio for Dining.",
    longDescription: [
      "Ixlb Dim Sum Eats Chinese “Pick Up” Kitchen. Top Cook-Line, Large Hoods for cooking dim sum Chinese dishes. Newly Built to High Standards.",
      "A Fully Equipped dim sum Chinese kitchen in the heart of Westwood Village, ready for your vision. Full Front Patio for Dining.",
      "Westwood Village sits right next to UCLA. That means you’ll be close to students, faculty, and the surrounding local communities. It’s a lively area where people are always looking for quick, satisfying food they can grab and go.",
      "This is an asset sale of a Top Cook Line and fully equipped dim sum Chinese kitchen and related assets built for a pick-up concept to new standards. The operating business is not for sale, so you’ll be starting fresh with your own brand, menu, and approach. Listed For Sale $305,000.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "A Fully Equipped dim sum Chinese kitchen, Newly Built to High Standards.",
        bullets: [
          "Top Cook-Line",
          "Large Hoods for cooking dim sum Chinese dishes",
          "Newly Built to High Standards",
          "Full Front Patio for Dining",
        ],
      },
      {
        heading: "Location",
        body: "Westwood Village sits right next to UCLA. That means you’ll be close to students, faculty, and the surrounding local communities. It’s a lively area where people are always looking for quick, satisfying food they can grab and go.",
      },
      {
        heading: "Deal Structure",
        body: "This is an asset sale of a Top Cook Line and fully equipped dim sum Chinese kitchen and related assets built for a pick-up concept to new standards. The operating business is not for sale, so you’ll be starting fresh with your own brand, menu, and approach. Listed For Sale $305,000.",
      },
    ],
    features: [
      "Asset Sale",
      "Listed For Sale $305,000",
      "Chinese “Pick Up” Kitchen",
      "Top Cook-Line",
      "Large Hoods for cooking dim sum Chinese dishes",
      "Newly Built to High Standards",
      "Full Front Patio for Dining",
      "Heart of Westwood Village, next to UCLA",
    ],
    images: [ixlbDimSumWestwood2, ixlbDimSumWestwood3, ixlbDimSumWestwood4, ixlbDimSumWestwood5],
  },
  {
    id: "R-006",
    slug: "restaurant-fully-equipped-asset-sale",
    type: "Asset Sale",
    title: "Restaurant Fully Equipped Top of the Line Asset Sale",
    location: "6535 Melrose Ave, Los Angeles, CA 90038",
    coords: [34.0835425, -118.3378551],
    price: "$285,000",
    offerPrice: 285000,
    priceNote: "Asset Sale · Total Rent $17,158.50 / month",
    sqft: "2,542 sq ft",
    leaseType: "Restaurant · Fully equipped",
    badge: "Available Now",
    description:
      "Restaurant Fully Equipped Top of the Line Asset Sale. Base Rent: $14,616.50. NNN: $2,542. Total Rent: $17,158.50. Square Footage: 2,542. $285,000.",
    longDescription: [
      "Restaurant Fully Equipped Top of the Line Asset Sale.",
      "Base Rent: $14,616.50. NNN: $2,542. Total Rent: $17,158.50.",
      "Square Footage: 2,542.",
      "$285,000.",
    ],
    sections: [
      {
        heading: "Deal Structure",
        body: "Restaurant asset sale. Fully Equipped Top of the Line. $285,000.",
        bullets: ["Fully Equipped Top of the Line", "Asset Sale", "$285,000"],
      },
      {
        heading: "Lease Terms",
        body: "Base Rent $14,616.50 plus NNN $2,542, Total Rent $17,158.50.",
        bullets: [
          "Base Rent: $14,616.50",
          "NNN: $2,542",
          "Total Rent: $17,158.50",
          "Square Footage: 2,542",
        ],
      },
    ],
    features: [
      "Fully Equipped Top of the Line",
      "Asset Sale",
      "Base Rent: $14,616.50",
      "NNN: $2,542",
      "Total Rent: $17,158.50",
      "Square Footage: 2,542",
      "$285,000",
    ],
    images: [
      restaurantFullyEquipped1,
      restaurantFullyEquipped2,
      restaurantFullyEquipped3,
      restaurantFullyEquipped4,
    ],
  },
  {
    id: "R-007",
    slug: "coffee-cafe-and-restaurant-combined-sale",
    type: "Asset Sale",
    title: "Two Restaurants Price of One, Sold Together",
    location:
      "1612 Santa Monica Blvd, Santa Monica, CA 90404 & 12200 Wilshire Blvd, Los Angeles, CA 90025",
    coords: [34.0257669, -118.4834686],
    price: "$585,000",
    offerPrice: 585000,
    priceNote: "Two Restaurants, Price of One — sold together",
    leaseType: "Restaurant + Coffee Cafe · Combined sale",
    badge: "2 Locations",
    description:
      "Two Restaurants Price of One, Sold together. Restaurant and Coffee Cafe combined for sale. Beautiful Coffee on Wilshire Blvd in West Los Angeles and a Restaurant on Santa Monica Blvd. in Santa Monica CA. For Sale Combined.",
    longDescription: [
      "Two Restaurants Price of One, Sold together.",
      "Restaurant and Coffee Cafe combined for sale.",
      "Beautiful Coffee on Wilshire Blvd in West Los Angeles and a Restaurant on Santa Monica Blvd. in Santa Monica CA. For Sale Combined.",
      "The Restaurant Cooks and Bakes for the Coffee Cafe on Wilshire Blvd., in West Los Angeles.",
    ],
    sections: [
      {
        heading: "Restaurant — 1612 Santa Monica Blvd, Santa Monica",
        body: "The Restaurant is Open, Fully Equipped and Permitted, Dine-In. The Restaurant Cooks and Bakes for the Coffee Cafe on Wilshire Blvd., in West Los Angeles.",
        bullets: [
          "Open, Fully Equipped and Permitted",
          "Dine-In",
          "Large Walk-In fridge",
          "18 foot hood",
          "Shopping Center Parking Lot",
          "Rent approximately $6,500",
        ],
      },
      {
        heading: "Coffee Cafe — 12200 Wilshire Blvd, West Los Angeles, CA 90025",
        body: "Beautiful Coffee Cafe on Wilshire Blvd in West Los Angeles. Turn Key. Open Permitted & ready.",
        bullets: [
          "Large walk-in refrigerator and Freezer",
          "No Hood",
          "Turn Key",
          "Open Permitted & ready",
          "Rent approximately $7,600",
        ],
      },
    ],
    features: [
      "Two Restaurants Price of One, Sold together",
      "Restaurant and Coffee Cafe combined for sale",
      "Santa Monica Restaurant: Open, Fully Equipped and Permitted, Dine-In",
      "Santa Monica Restaurant: Large Walk-In fridge, 18 foot hood",
      "Santa Monica Restaurant: Shopping Center Parking Lot",
      "Santa Monica Restaurant: Rent approximately $6,500",
      "Restaurant Cooks and Bakes for the Coffee Cafe",
      "Wilshire Coffee Cafe: Turn Key, Open Permitted & ready",
      "Wilshire Coffee Cafe: Large walk-in refrigerator and Freezer",
      "Wilshire Coffee Cafe: No Hood, Rent approximately $7,600",
    ],
    images: [santaMonica1, coffeeShopAssetSale1, santaMonica2, coffeeCafeRestaurantCombined1],
  },
  {
    id: "R-008",
    slug: "open-mediterranean-restaurant-asset-sale",
    type: "Asset Sale",
    title: "Open Mediterranean Restaurant Asset Sale",
    location: "Glendale, CA — near Glendale Community College",
    price: "$150,000",
    offerPrice: 150000,
    priceNote: "Asset Sale · Total Rent $6,924.12 / month",
    sqft: "1,100 sq ft",
    leaseType: "Restaurant · Fully equipped",
    badge: "Asset Sale",
    description:
      "Imagine stepping into an Open Mediterranean restaurant that is already set up and ready for your vision. This asset sale gives you a fully equipped space built for serious cooking, along with the tools to start serving guests quickly.",
    longDescription: [
      "Imagine stepping into an Open Mediterranean restaurant that is already set up and ready for your vision. This asset sale gives you a fully equipped space built for serious cooking, along with the tools to start serving guests quickly.",
      "The restaurant has served the Glendale Community College community as well as local residents. That mix of students, staff, and neighbors points to a setting with steady foot traffic and a welcoming local feel.",
      "If you’re a chef, an experienced restaurateur, or a first-time owner ready to open your own place, this is a chance to skip much of the costly and time-consuming build-out. A solid kitchen setup and a unique bread-baking feature can help you stand out from day one.",
      "Contact us to take a closer look. Purchase Price $150,000.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "A fully equipped space built for serious cooking, with the tools to start serving guests quickly.",
        bullets: [
          "A Puri tandoori oven, used to prepare fresh bread in-house. Bread made on site is a real point of pride in Mediterranean cuisine, and it gives you a signature item guests can see and smell.",
          "12-foot hood. You’ll have the space and layout to run a busy kitchen with confidence.",
          "Equipment that supports a complete restaurant operation, so you can focus on your menu and your guests.",
        ],
      },
      {
        heading: "Equipment",
        body: "Equipment included in the asset sale:",
        bullets: [
          "(1) Cook rite stock pot",
          "(1) Ideal 12 kebab grill",
          "(1) Arctic air 2 door refrigerator",
          "(1) True freezer 1 door",
          "(2) Hamilton beach micro wave",
          "(1) Vevor dough roller",
          "(2) Rice cooker",
          "(1) Avantco hot water maker",
          "(1) Avantco soda machine",
        ],
      },
      {
        heading: "Deal Structure",
        body: "This is an asset sale. You are acquiring the restaurant’s equipment and related assets, not an operating business.",
        bullets: [
          "This is an asset sale. You are acquiring the restaurant’s equipment and related assets, not an operating business.",
          "You’ll have the freedom to shape the concept, menu, and brand in your own way, whether you stay with Mediterranean cuisine or put your own spin on it without competing with the neighboring restaurants.",
          "Details on the specific equipment list, lease terms, and pricing details are best discussed directly with the Penthouse Advisors INC. Business Agent, so you can see exactly what fits your plans.",
          "Purchase Price: $150,000",
        ],
      },
      {
        heading: "Lease Terms",
        body: "Total monthly rent of $6,924.12. 2 years remaining on the lease plus (2) 5 year options.",
        bullets: [
          "Base rent: $4,895.96",
          "NNN: $745.29",
          "Real estate tax: $1,031.74",
          "Insurance: $139.34",
          "Management fee: $111.79",
          "Total: $6,924.12",
          "Square footage: 1,100",
          "Time remaining on lease: 2 years remaining plus (2) 5 year options",
        ],
      },
    ],
    features: [
      "Asset Sale",
      "Purchase Price: $150,000",
      "Puri tandoori oven for fresh in-house bread",
      "12-foot hood",
      "Fully equipped for a complete restaurant operation",
      "Total Rent: $6,924.12 / month",
      "Square Footage: 1,100",
      "2 years remaining on lease plus (2) 5 year options",
      "Serves Glendale Community College and local residents",
    ],
    images: [glendaleMediterranean1, glendaleMediterranean2, glendaleMediterranean3, glendaleMediterranean4],
  },
];

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}
