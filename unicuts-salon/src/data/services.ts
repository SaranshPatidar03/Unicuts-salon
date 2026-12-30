/*
 * Actual Unicuts Salon services list.
 * Prices are intentionally set to "Contact for pricing" until confirmed.
 * To add real pricing later, simply replace priceLabel on any item below.
 */

export type ServiceCategory =
  | "All"
  | "Hair"
  | "Grooming"
  | "Skin Care"
  | "Hands & Feet";

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  /** Leave as "Contact for pricing" until official rates are provided */
  priceLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  badge?: string;
  /** Optional object-position class for balanced image framing */
  objectPosition?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "Hair",
  "Grooming",
  "Skin Care",
  "Hands & Feet",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "haircut-styling",
    title: "Haircut & Styling",
    category: "Hair",
    priceLabel: "Contact for pricing",
    description:
      "Tailored cuts, neat trims, and polished blow-dry styling crafted for fresh, everyday confidence.",
    image: "/images/service-haircut.jpg",
    imageAlt: "Master stylist performing a precision haircut with brushed gold shears",
    badge: "Signature",
  },
  {
    id: "beard-grooming",
    title: "Beard Grooming",
    category: "Grooming",
    priceLabel: "Contact for pricing",
    description:
      "Precision beard shaping, clean line-ups, and attentive grooming finish in a relaxed setting.",
    image: "/images/service-beard.jpg",
    imageAlt: "Barber shaping and trimming a neatly styled beard in a luxury salon chair",
    objectPosition: "object-[center_25%]",
  },
  {
    id: "facials-cleanups",
    title: "Facials & Cleanups",
    category: "Skin Care",
    priceLabel: "Contact for pricing",
    description:
      "Deep cleansing, gentle exfoliation, and soothing facial rituals that refresh tired, dull skin.",
    image: "/images/service-facial.jpg",
    imageAlt: "Serene luxury facial and cleanup treatment with warm cream linens and candlelight",
    badge: "Most Loved",
  },
  {
    id: "hair-spa-care",
    title: "Hair Spa & Hair Care",
    category: "Hair",
    priceLabel: "Contact for pricing",
    description:
      "Nourishing hair spa therapy and conditioning care designed to leave hair soft, smooth, and revitalized.",
    image: "/images/service-treatment.jpg",
    imageAlt: "Luxury amber hair oil bottles, brushed gold comb, and warm towels on dark marble",
  },
  {
    id: "threading-waxing",
    title: "Threading & Waxing",
    category: "Skin Care",
    priceLabel: "Contact for pricing",
    description:
      "Neat eyebrow threading and gentle, hygienic waxing services for clean, smooth skin.",
    image: "/images/service-threading.jpg",
    imageAlt: "Refined eyebrow threading and gentle skincare service inside a warm luxury salon",
  },
  {
    id: "manicure-pedicure",
    title: "Manicure & Pedicure",
    category: "Hands & Feet",
    priceLabel: "Contact for pricing",
    description:
      "Restorative nail care, exfoliation, and relaxing hand and foot pampering for a polished look.",
    image: "/images/service-manicure.jpg",
    imageAlt: "Luxury manicure and pedicure spa care with cream towels and gold accents",
  },
  {
    id: "detan-skin-care",
    title: "Detan & Skin Care",
    category: "Skin Care",
    priceLabel: "Contact for pricing",
    description:
      "Targeted detan packs and rejuvenating skincare rituals to brighten tone and restore natural clarity.",
    image: "/images/service-bridal.jpg",
    imageAlt: "Radiant glowing skin portrait illustrating Unicuts Salon detan and skincare results",
    objectPosition: "object-[center_20%]",
  },
];
