import type {
  BookingStepMeta,
  SlotPeriod,
  StylistProfile,
} from "@/types/booking";

export const NO_PREFERENCE_STYLIST_ID = "no-preference";

export const BOOKING_STEPS: BookingStepMeta[] = [
  { number: 1, label: "Select Service", shortLabel: "Service" },
  { number: 2, label: "Select Stylist", shortLabel: "Stylist" },
  { number: 3, label: "Date & Time", shortLabel: "Date" },
  { number: 4, label: "Your Details", shortLabel: "Details" },
  { number: 5, label: "Review", shortLabel: "Review" },
  { number: 6, label: "Confirmation", shortLabel: "Done" },
];

/*
 * Demonstration staff profiles ONLY — clearly labeled on the booking UI.
 * Replace with verified Unicuts Salon team members when ready.
 */
export const DEMO_STYLISTS: StylistProfile[] = [
  {
    id: "demo-aarav",
    name: "Aarav Mehta",
    role: "Senior Hair Stylist (Demo)",
    specialization: "Haircuts, Beard Grooming & Styling",
    experience: "8+ Years Experience",
    image: "/images/team-aarav.jpg",
    imageAlt: "Demonstration portrait for Aarav Mehta, senior hair stylist",
    isDemo: true,
  },
  {
    id: "demo-meera",
    name: "Meera Kapoor",
    role: "Skin & Hair Care Specialist (Demo)",
    specialization: "Facials, Hair Spa & Detan Care",
    experience: "6+ Years Experience",
    image: "/images/team-meera.jpg",
    imageAlt: "Demonstration portrait for Meera Kapoor, skin and hair care specialist",
    isDemo: true,
  },
  {
    id: "demo-kabir",
    name: "Kabir Sharma",
    role: "Grooming Specialist (Demo)",
    specialization: "Precision Cuts & Beard Shaping",
    experience: "7+ Years Experience",
    image: "/images/team-kabir.jpg",
    imageAlt: "Demonstration portrait for Kabir Sharma, grooming specialist",
    isDemo: true,
  },
];

export interface BaseSlotTemplate {
  id: string;
  time: string;
  period: SlotPeriod;
}

/*
 * Demo time slots — actual Unicuts Salon timings and live slot availability
 * are not connected to a backend yet.
 */
export const DEMO_SLOT_TEMPLATES: BaseSlotTemplate[] = [
  { id: "slot-1000", time: "10:00 AM", period: "Morning" },
  { id: "slot-1045", time: "10:45 AM", period: "Morning" },
  { id: "slot-1130", time: "11:30 AM", period: "Morning" },
  { id: "slot-1230", time: "12:30 PM", period: "Afternoon" },
  { id: "slot-1400", time: "2:00 PM", period: "Afternoon" },
  { id: "slot-1500", time: "3:00 PM", period: "Afternoon" },
  { id: "slot-1600", time: "4:00 PM", period: "Afternoon" },
  { id: "slot-1730", time: "5:30 PM", period: "Evening" },
  { id: "slot-1830", time: "6:30 PM", period: "Evening" },
  { id: "slot-1930", time: "7:30 PM", period: "Evening" },
];
