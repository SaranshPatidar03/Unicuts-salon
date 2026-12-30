/*
 * Special Combo Offers with confirmed Unicuts Salon pricing.
 * Easily add, edit, or reorder combo packages here.
 */

export interface ComboOffer {
  id: string;
  title: string;
  audience: string;
  price: string;
  badge: string;
  description: string;
  includes: string[];
}

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: "combo-mens",
    title: "Men's Combo",
    audience: "Complete Grooming Package",
    price: "₹649",
    badge: "Best Value",
    description:
      "An all-in-one refresh covering precision hairstyling, sharp beard care, skin brightening, and restorative hair spa.",
    includes: ["Haircut", "Beard", "Detan", "Hair Spa"],
  },
  {
    id: "combo-womens",
    title: "Women's Combo",
    audience: "Essential Beauty Package",
    price: "₹799",
    badge: "Popular Choice",
    description:
      "A thoughtfully paired self-care trio for silky nourished hair, clean shaping, and luminous refreshed skin.",
    includes: ["Hair Spa", "Threading", "Cleanup"],
  },
];

/*
 * Representative preferred time preferences shown inside the preview booking modal.
 * Actual opening hours are confirmed by phone until published.
 */
export const PREFERRED_TIMES: string[] = [
  "Morning",
  "Afternoon",
  "Evening",
];
