/*
 * Core branding, navigation, feature highlights, and verified contact info
 * for Unicuts Salon. Update values here to reflect changes site-wide.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface WhyChooseUsItem {
  id: "stylists" | "hygiene" | "products" | "care";
  title: string;
  description: string;
}

export interface PhoneContact {
  label: string;
  display: string;
  href: string;
}

export const SITE_INFO = {
  brandName: "Unicuts",
  brandSuffix: "Salon",
  fullName: "Unicuts Salon",
  tagline: "Look Fresh, Feel Confident",
  subtitle: "Hair | Skin | Grooming",
  description: "Your Neighbourhood Salon for Complete Grooming.",
  copyrightYear: 2026,
  heroImage: "/images/hero-salon.jpg",
  heroImageAlt:
    "Luxury black, brushed gold, and warm cream interior of Unicuts Salon with arched mirrors and warm ambient lighting",
  highlights: [
    { label: "Disciplines", value: "Hair | Skin | Grooming" },
    { label: "Experience", value: "Men & Women" },
    { label: "Combos", value: "Starting from ₹649" },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Combos", href: "#combos" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "stylists",
    title: "Expert Stylists",
    description:
      "Skilled grooming and beauty professionals attentive to classic cuts, contemporary trends, and flattering finishes.",
  },
  {
    id: "hygiene",
    title: "Hygienic & Safe",
    description:
      "Clean stations, sanitized tools, and fresh linen for a comfortable, worry-free visit every single time.",
  },
  {
    id: "products",
    title: "Premium Products",
    description:
      "Carefully selected hair, beard, and skincare formulations chosen to protect, nourish, and elevate results.",
  },
  {
    id: "care",
    title: "Personalized Care",
    description:
      "Thoughtful one-on-one consultations so every haircut, facial, or grooming session suits you naturally.",
  },
];

/*
 * Verified contact information only — do NOT invent city, postal code,
 * opening hours, social media handles, or exact map coordinates.
 */
export const CONTACT_INFO = {
  address: "Shop No. 1, The New Door Society",
  phones: [
    {
      label: "Phone 1",
      display: "+91 98966 11331",
      href: "tel:+919896611331",
    },
    {
      label: "Phone 2",
      display: "+91 86900 21331",
      href: "tel:+918690021331",
    },
  ] as PhoneContact[],
  locationNote:
    "Full city, postal code, and map link will be added once confirmed. Call either number above for directions.",
  hoursNote: "Call us directly for today's opening hours & slot availability.",
};
