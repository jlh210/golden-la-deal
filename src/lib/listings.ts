import santaMonica1 from "@/assets/santa-monica-1.png";
import santaMonica2 from "@/assets/santa-monica-2.png";
import restaurantFullyEquipped1 from "@/assets/restaurant-fully-equipped-1.jpeg";
import restaurantFullyEquipped2 from "@/assets/restaurant-fully-equipped-2.jpeg";
import restaurantFullyEquipped3 from "@/assets/restaurant-fully-equipped-3.jpeg";
import restaurantFullyEquipped4 from "@/assets/restaurant-fully-equipped-4.jpeg";
import glendaleMediterranean1 from "@/assets/glendale-mediterranean-1.jpeg";
import glendaleMediterranean2 from "@/assets/glendale-mediterranean-2.jpeg";
import glendaleMediterranean3 from "@/assets/glendale-mediterranean-3.jpeg";
import glendaleMediterranean4 from "@/assets/glendale-mediterranean-4.jpeg";
import pickUpKitchenWestwood1 from "@/assets/pick-up-kitchen-westwood-1.jpg";
import sunsetLaBreaRestaurant1 from "@/assets/sunset-la-brea-restaurant-1.jpg";
import openPermittedRestaurant3Hoods2 from "@/assets/open-permitted-restaurant-3-hoods-2.jpg";
import sunsetHollywoodRestaurant1 from "@/assets/sunset-hollywood-restaurant-1.jpg";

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
    id: "R-012",
    slug: "open-working-permitted-restaurant-sunset-blvd-hollywood",
    type: "Asset Sale",
    title: "Open, Working, Permitted Restaurant",
    location: "Sunset Blvd, Hollywood, CA",
    price: "$225,000",
    offerPrice: 225000,
    priceNote: "Asking $225,000 · Rent approximately $5,792 / month",
    sqft: "Roughly 950 sq ft",
    leaseType: "Restaurant · Open, Working & Permitted",
    badge: "New",
    images: [sunsetHollywoodRestaurant1],
    description:
      "Open, Working, Permitted Restaurant on Sunset Blvd, Hollywood CA. Hood Size: 12 ft. Roughly 950 sq ft. Rent approximately $5,792. 3 years remaining on the lease, 1 five year Option. Asking $225,000.",
    longDescription: [
      "Open, Working, Permitted Restaurant.",
      "Sunset Blvd, Hollywood CA.",
      "Hood Size: 12 ft. Size: Roughly 950 sq ft.",
      "Rent: Approximately $5,792. Lease Term Remaining: 3 Years, plus 1 five year Option.",
      "Hours: Lunch 11:30AM-3:00PM. Dinner 5:00PM-9:00PM. Happy Hours 5:00PM-7:00PM.",
      "Asking $225,000.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "Open, Working, Permitted Restaurant.",
        bullets: ["Open & Working Restaurant", "Permitted Restaurant", "Hood Size: 12 ft"],
      },
      {
        heading: "Location",
        body: "Sunset Blvd, Hollywood CA.",
      },
      {
        heading: "Hours of Operation",
        body: "Lunch and dinner service with happy hours.",
        bullets: ["Lunch: 11:30AM-3:00PM", "Dinner: 5:00PM-9:00PM", "Happy Hours: 5:00PM-7:00PM"],
      },
      {
        heading: "Lease Terms",
        body: "Rent approximately $5,792. 3 years remaining on the lease, 1 five year Option.",
        bullets: [
          "Rent: Approximately $5,792",
          "Size: Roughly 950 sq ft",
          "Lease Term Remaining: 3 Years",
          "Option: 1 five year Option",
          "Asking $225,000",
        ],
      },
    ],
    features: [
      "Open & Working Restaurant",
      "Permitted Restaurant",
      "Sunset Blvd, Hollywood CA",
      "Hood Size: 12 ft",
      "Size: Roughly 950 sq ft",
      "Rent: Approximately $5,792",
      "Lease Term Remaining: 3 Years",
      "1 five year Option",
      "Lunch 11:30AM-3:00PM · Dinner 5:00PM-9:00PM",
      "Happy Hours 5:00PM-7:00PM",
      "Asking $225,000",
    ],
  },
  {
    id: "R-011",
    slug: "open-permitted-restaurant-3-hoods-2300-sqft",
    type: "Asset Sale",
    title: "Closed and Permitted Restaurant — 3 Hoods",
    location: "7140 De Soto Ave, Canoga Park, CA 91313",
    price: "$130,000",
    offerPrice: 130000,
    priceNote: "Asking $130,000 · Deposit $75,000, seller will carry · Rent approximately $5,800 / month",
    sqft: "Roughly 2,300 sq ft",
    leaseType: "Restaurant · Closed & Permitted",
    badge: "New",
    images: [openPermittedRestaurant3Hoods2],
    description:
      "Closed and Permitted Restaurant. 3 Hoods, different sizes. Walk-In Refrigerator. Roughly 2,300 sq ft. Rent approximately $5,800. 4 years remaining on the lease. Asking $130,000. Deposit $75,000 seller will carry.",
    longDescription: [
      "Closed and Permitted Restaurant.",
      "3 Hoods, different sizes. Walk-In Refrigerator.",
      "Size: Roughly 2,300 sq ft.",
      "Rent: Approximately $5,800. Lease Term Remaining: 4 Years.",
      "Asking $130,000. Deposit $75,000 seller will carry.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "Closed and Permitted Restaurant.",
        bullets: ["Closed Restaurant", "Permitted Restaurant", "3 Hoods, different sizes", "Walk-In Refrigerator"],
      },
      {
        heading: "Lease Terms",
        body: "Rent approximately $5,800. 4 years remaining on the lease.",
        bullets: [
          "Rent: Approximately $5,800",
          "Size: Roughly 2,300 sq ft",
          "Lease Term Remaining: 4 Years",
          "Asking $130,000",
          "Deposit $75,000, seller will carry",
        ],
      },
    ],
    features: [
      "Closed Restaurant",
      "Permitted Restaurant",
      "3 Hoods, different sizes",
      "Walk-In Refrigerator",
      "Size: Roughly 2,300 sq ft",
      "Rent: Approximately $5,800",
      "Lease Term Remaining: 4 Years",
      "Asking $130,000",
      "Deposit $75,000, seller will carry",
    ],
  },
  {
    id: "R-010",
    slug: "restaurant-equipped-with-wok-sunset-la-brea",
    type: "Asset Sale",
    title: "Open, Working, Permitted Restaurant, Clean Condition",
    location: "Corner of Sunset Blvd & La Brea Ave, Los Angeles, CA",
    coords: [34.0981, -118.3443],
    price: "$95,000",
    offerPrice: 95000,
    priceNote: "Asking $95,000 · Rent approximately $8,000 / month",
    sqft: "Roughly 1,300 sq ft",
    leaseType: "Restaurant · Open, Working & Permitted",
    badge: "Available Now",
    images: [sunsetLaBreaRestaurant1],
    description:
      "Restaurant Open, Working, Permitted Restaurant, Clean Condition. Corner of Sunset Blvd and La Brea. Hood Size: 15-20 ft. Roughly 1,300 sq ft. Rent approximately $8,000. 4 years remaining on the lease. Asking $95,000.",
    longDescription: [
      "Restaurant Open, Working, Permitted Restaurant, Clean Condition.",
      "Corner of Sunset Blvd and La Brea.",
      "Hood Size: 15-20 ft. Size: Roughly 1,300 sq ft.",
      "Rent: Approximately $8,000. Lease Term Remaining: 4 Years.",
      "Asking $95,000.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "Restaurant Open, Working, Permitted Restaurant, Clean Condition.",
        bullets: ["Open & Working Restaurant", "Permitted Restaurant", "Clean Condition", "Hood Size: 15-20 ft"],
      },
      {
        heading: "Location",
        body: "Corner of Sunset Blvd and La Brea.",
      },
      {
        heading: "Lease Terms",
        body: "Rent approximately $8,000. 4 years remaining on the lease.",
        bullets: [
          "Rent: Approximately $8,000",
          "Size: Roughly 1,300 sq ft",
          "Lease Term Remaining: 4 Years",
          "Asking $95,000",
        ],
      },
    ],
    features: [
      "Open & Working Restaurant",
      "Permitted Restaurant",
      "Clean Condition",
      "Corner of Sunset Blvd and La Brea",
      "Hood Size: 15-20 ft",
      "Size: Roughly 1,300 sq ft",
      "Rent: Approximately $8,000",
      "Lease Term Remaining: 4 Years",
      "Asking $95,000",
    ],
  },
  {
    id: "R-009",
    slug: "ixlb-dim-sum-eats-chinese-pick-up-kitchen-asset-sale",
    type: "Asset Sale",
    title: "“Pick Up” Kitchen",
    location: "Westwood Village, Los Angeles, CA — next to UCLA",
    price: "$305,000",
    offerPrice: 305000,
    priceNote: "Asset Sale · Listed For Sale",
    leaseType: "Kitchen · Fully equipped",
    badge: "Asset Sale",
    description:
      "“Pick Up” Kitchen, Fully Equipped kitchen in the heart of Westwood Village. Full Front Patio for Dining.",
    longDescription: [
      "“Pick Up” Kitchen, Fully Equipped kitchen in the heart of Westwood Village. Full Front Patio for Dining.",
      "Westwood Village sits right next to UCLA.",
      "Asset sale of a Top Cook Line and fully equipped kitchen and related assets built for a pick-up concept to new standards. The operating business is not for sale, so you’ll be starting fresh with your own brand, menu, and approach. That means you’ll be close to students, faculty, and the surrounding local communities.",
      "Lively area where people are always looking for quick, satisfying food they can grab and go.",
    ],
    sections: [
      {
        heading: "Kitchen & Equipment",
        body: "“Pick Up” Kitchen, Fully Equipped kitchen in the heart of Westwood Village. Full Front Patio for Dining.",
      },
      {
        heading: "Location",
        body: "Westwood Village sits right next to UCLA. Lively area where people are always looking for quick, satisfying food they can grab and go.",
      },
      {
        heading: "Deal Structure",
        body: "Asset sale of a Top Cook Line and fully equipped kitchen and related assets built for a pick-up concept to new standards. The operating business is not for sale, so you’ll be starting fresh with your own brand, menu, and approach. Listed For Sale $305,000.",
      },
    ],
    features: [
      "Asset Sale",
      "Listed For Sale $305,000",
      "Chinese “Pick Up” Kitchen",
      "Top Cook-Line",
      "Large Hoods for cooking",
      "Newly Built to High Standards",
      "Full Front Patio for Dining",
      "Heart of Westwood Village, next to UCLA",
    ],
    images: [pickUpKitchenWestwood1],
  },
  {
    id: "R-006",
    slug: "restaurant-fully-equipped-asset-sale",
    type: "Asset Sale",
    title: "Restaurant Fully Equipped Top of the Line Asset Sale",
    location: "6535 Melrose Ave, Los Angeles, CA 90038",
    coords: [34.0835425, -118.3378551],
    price: "$225,000",
    offerPrice: 225000,
    priceNote: "Asset Sale · Total Rent $17,158.50 / month",
    sqft: "2,542 sq ft",
    leaseType: "Restaurant · Fully equipped",
    badge: "Available Now",
    description:
      "Restaurant Fully Equipped Top of the Line Asset Sale. Base Rent: $14,616.50. NNN: $2,542. Total Rent: $17,158.50. Square Footage: 2,542. $225,000.",
    longDescription: [
      "Restaurant Fully Equipped Top of the Line Asset Sale.",
      "Base Rent: $14,616.50. NNN: $2,542. Total Rent: $17,158.50.",
      "Square Footage: 2,542.",
      "$225,000.",
    ],
    sections: [
      {
        heading: "Deal Structure",
        body: "Restaurant asset sale. Fully Equipped Top of the Line. $225,000.",
        bullets: ["Fully Equipped Top of the Line", "Asset Sale", "$225,000"],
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
      "$225,000",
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
    title: "Restaurant, Open, Fully Equipped, Permitted",
    location: "1612 Santa Monica Blvd, Santa Monica, CA 90404",
    coords: [34.0257669, -118.4834686],
    price: "$97,000",
    offerPrice: 97000,
    priceNote: "Lease Assignment · Rent approximately $6,500 / month",
    leaseType: "Restaurant · Lease Assignment",
    badge: "Lease Assignment",
    description:
      "Restaurant, Open, Fully Equipped, Permitted, Dine-In, Large Walk-In fridge, 18 foot hood, Shopping Center Parking Lot. Rent approximately $6,500. Lease Assignment.",
    longDescription: [
      "Restaurant, Open, Fully Equipped, Permitted, Dine-In.",
      "Large Walk-In fridge, 18 foot hood, Shopping Center Parking Lot.",
      "Rent approximately $6,500.",
      "Lease Assignment.",
    ],
    sections: [
      {
        heading: "Restaurant — 1612 Santa Monica Blvd, Santa Monica",
        body: "Restaurant, Open, Fully Equipped, Permitted, Dine-In. Rent approximately $6,500. Lease Assignment.",
        bullets: [
          "Open, Fully Equipped, Permitted",
          "Dine-In",
          "Large Walk-In fridge",
          "18 foot hood",
          "Shopping Center Parking Lot",
          "Rent approximately $6,500",
          "Lease Assignment",
        ],
      },
    ],
    features: [
      "Restaurant, Open, Fully Equipped, Permitted",
      "Dine-In",
      "Large Walk-In fridge",
      "18 foot hood",
      "Shopping Center Parking Lot",
      "Rent approximately $6,500",
      "Lease Assignment",
    ],
    images: [santaMonica1, santaMonica2],
  },
  {
    id: "R-008",
    slug: "open-mediterranean-restaurant-asset-sale",
    type: "Asset Sale",
    title: "Open Mediterranean Restaurant Asset Sale",
    location: "1500 Canada Blvd, Glendale, CA 91028 — near Glendale Community College",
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
