/*
 * Gallery visuals and clearly labeled demonstration customer reviews.
 * Replace sample reviews with verified guest feedback once collected.
 */

export type GalleryCategory =
  | "All"
  | "Salon Ambience"
  | "Hair & Grooming"
  | "Skin & Beauty";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  service: string;
  rating: number;
  quote: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Salon Ambience",
  "Hair & Grooming",
  "Skin & Beauty",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-atelier",
    title: "Styling Studio",
    category: "Salon Ambience",
    caption:
      "Black, brushed gold, and warm cream tones creating a calm, elevated salon atmosphere.",
    image: "/images/hero-salon.jpg",
    imageAlt: "Luxury styling floor with arched backlit gold mirrors and cream chairs",
  },
  {
    id: "gallery-reception",
    title: "Reception Lounge",
    category: "Salon Ambience",
    caption:
      "Dark marble finishes, brass sconces, and welcoming seating for every guest.",
    image: "/images/gallery-interior-1.jpg",
    imageAlt: "Salon reception lounge with black marble desk and cream armchairs",
  },
  {
    id: "gallery-hair-waves",
    title: "Smooth Styling Finish",
    category: "Hair & Grooming",
    caption:
      "Glossy layered waves styled for soft movement and lasting shine.",
    image: "/images/gallery-hair-1.jpg",
    imageAlt: "Glossy wavy hair transformation under soft golden studio light",
    objectPosition: "object-top",
  },
  {
    id: "gallery-mens-taper",
    title: "Sharp Taper & Beard",
    category: "Hair & Grooming",
    caption:
      "Crisp taper fade paired with a clean, balanced beard contour.",
    image: "/images/gallery-hair-2.jpg",
    imageAlt: "Stylish man with a modern textured taper haircut and sculpted beard",
    objectPosition: "object-[center_22%]",
  },
  {
    id: "gallery-facial-glow",
    title: "Calm Facial Ritual",
    category: "Skin & Beauty",
    caption:
      "Restorative skincare sessions in warm cream linen and soft ambient light.",
    image: "/images/service-facial.jpg",
    imageAlt: "Peaceful spa facial treatment with warm candlelight and cream linens",
  },
  {
    id: "gallery-hair-spa",
    title: "Nourishing Hair Care",
    category: "Skin & Beauty",
    caption:
      "Botanical oils, gentle combs, and warm towels curated for hair spa rituals.",
    image: "/images/service-treatment.jpg",
    imageAlt: "Amber oil dropper bottles, gold comb, and cream towels on dark marble",
  },
];

/*
 * Demonstration reviews ONLY — clearly labeled on the page as sample content.
 * Replace these with verified Unicuts Salon customer reviews before launch.
 */
export const DEMO_REVIEWS: ReviewItem[] = [
  {
    id: "demo-review-1",
    name: "Sample Guest A",
    service: "Men's Combo — ₹649",
    rating: 5,
    quote:
      "Placeholder review: Clean, relaxing atmosphere and great value on the complete grooming combo.",
  },
  {
    id: "demo-review-2",
    name: "Sample Guest B",
    service: "Women's Combo — ₹799",
    rating: 5,
    quote:
      "Placeholder review: Thoughtful service, hygienic setup, and a lovely hair spa and cleanup finish.",
  },
  {
    id: "demo-review-3",
    name: "Sample Guest C",
    service: "Haircut & Styling",
    rating: 5,
    quote:
      "Placeholder review: Friendly team who listen carefully and give a fresh, natural-looking cut.",
  },
  {
    id: "demo-review-4",
    name: "Sample Guest D",
    service: "Facials & Cleanups",
    rating: 5,
    quote:
      "Placeholder review: Peaceful ambience and attentive skincare that left my skin feeling refreshed.",
  },
];
