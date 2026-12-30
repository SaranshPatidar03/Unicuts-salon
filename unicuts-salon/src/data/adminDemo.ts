import {
  COMBO_OFFERS,
  CONTACT_INFO,
  DEMO_STYLISTS,
  GALLERY_ITEMS,
  SERVICES,
  SITE_INFO,
} from "./salonData";
import type {
  ActivityLogItem,
  AdminAppointment,
  AdminComboItem,
  AdminCustomer,
  AdminGalleryItem,
  AdminReviewItem,
  AdminSectionId,
  AdminServiceItem,
  AdminStaff,
  ChartDataPoint,
  SalonSettingsDemo,
  ServiceRevenueRow,
} from "@/types/admin";

/*
 * Clearly labeled DEMONSTRATION DATA for the /admin prototype.
 * No real customer data, appointments, or revenue records are stored here.
 */

export interface AdminNavItem {
  id: AdminSectionId;
  label: string;
  group: "Overview" | "Operations" | "Content" | "Insights";
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { id: "dashboard", label: "Dashboard", group: "Overview" },
  { id: "appointments", label: "Appointments", group: "Operations" },
  { id: "customers", label: "Customers", group: "Operations" },
  { id: "staff", label: "Staff", group: "Operations" },
  { id: "services", label: "Services", group: "Content" },
  { id: "combos", label: "Combo Offers", group: "Content" },
  { id: "gallery", label: "Gallery", group: "Content" },
  { id: "reviews", label: "Reviews", group: "Content" },
  { id: "revenue", label: "Revenue", group: "Insights" },
  { id: "settings", label: "Settings", group: "Insights" },
];

export const AVAILABLE_IMAGE_OPTIONS: Array<{ label: string; path: string }> = [
  { label: "Salon Atelier (Hero)", path: "/images/hero-salon.jpg" },
  { label: "Reception Lounge", path: "/images/gallery-interior-1.jpg" },
  { label: "Haircut & Styling", path: "/images/service-haircut.jpg" },
  { label: "Beard Grooming", path: "/images/service-beard.jpg" },
  { label: "Facials & Cleanups", path: "/images/service-facial.jpg" },
  { label: "Hair Spa & Care", path: "/images/service-treatment.jpg" },
  { label: "Threading & Waxing", path: "/images/service-threading.jpg" },
  { label: "Manicure & Pedicure", path: "/images/service-manicure.jpg" },
  { label: "Detan / Glow Skin", path: "/images/service-bridal.jpg" },
  { label: "Hair Colouring", path: "/images/service-colouring.jpg" },
  { label: "Smooth Waves Look", path: "/images/gallery-hair-1.jpg" },
  { label: "Taper & Beard Look", path: "/images/gallery-hair-2.jpg" },
];

export const INITIAL_APPOINTMENTS: AdminAppointment[] = [
  {
    id: "UC-1041",
    customerName: "Rohan Verma (Demo)",
    mobile: "+91 98765 00101",
    service: "Men's Combo — ₹649",
    stylist: "Aarav Mehta",
    date: "2026-12-29",
    time: "10:00 AM",
    estimatedAmount: 649,
    status: "Confirmed",
    notes: "Classic short taper with neat beard trim.",
  },
  {
    id: "UC-1042",
    customerName: "Priya Nair (Demo)",
    mobile: "+91 98765 00102",
    service: "Women's Combo — ₹799",
    stylist: "Meera Kapoor",
    date: "2026-12-29",
    time: "11:30 AM",
    estimatedAmount: 799,
    status: "Pending",
    notes: "Sensitive skin cleanup preferred.",
  },
  {
    id: "UC-1043",
    customerName: "Karan Malhotra (Demo)",
    mobile: "+91 98765 00103",
    service: "Beard Grooming",
    stylist: "Kabir Sharma",
    date: "2026-12-29",
    time: "12:30 PM",
    estimatedAmount: null,
    status: "Completed",
  },
  {
    id: "UC-1044",
    customerName: "Anjali Rao (Demo)",
    mobile: "+91 98765 00104",
    service: "Facials & Cleanups",
    stylist: "Meera Kapoor",
    date: "2026-12-29",
    time: "2:00 PM",
    estimatedAmount: null,
    status: "Confirmed",
  },
  {
    id: "UC-1045",
    customerName: "Vikram Sethi (Demo)",
    mobile: "+91 98765 00105",
    service: "Men's Combo — ₹649",
    stylist: "Kabir Sharma",
    date: "2026-12-29",
    time: "4:00 PM",
    estimatedAmount: 649,
    status: "Pending",
  },
  {
    id: "UC-1046",
    customerName: "Neha Joshi (Demo)",
    mobile: "+91 98765 00106",
    service: "Manicure & Pedicure",
    stylist: "No Preference",
    date: "2026-12-29",
    time: "5:30 PM",
    estimatedAmount: null,
    status: "Completed",
  },
  {
    id: "UC-1047",
    customerName: "Siddharth Jain (Demo)",
    mobile: "+91 98765 00107",
    service: "Haircut & Styling",
    stylist: "Aarav Mehta",
    date: "2026-12-30",
    time: "11:00 AM",
    estimatedAmount: null,
    status: "Confirmed",
  },
  {
    id: "UC-1048",
    customerName: "Ritika Bansal (Demo)",
    mobile: "+91 98765 00108",
    service: "Women's Combo — ₹799",
    stylist: "Meera Kapoor",
    date: "2026-12-30",
    time: "3:00 PM",
    estimatedAmount: 799,
    status: "Cancelled",
    notes: "Demo cancelled slot example.",
  },
];

export const INITIAL_CUSTOMERS: AdminCustomer[] = [
  {
    id: "cust-1",
    name: "Rohan Verma (Demo)",
    mobile: "+91 98765 00101",
    email: "rohan.demo@example.com",
    totalVisits: 6,
    lastVisit: "29 Dec 2026",
    notes: "Prefers subtle scissor fade and evening slots.",
    history: [
      { bookingId: "UC-1041", service: "Men's Combo — ₹649", date: "29 Dec 2026", status: "Confirmed" },
      { bookingId: "UC-0998", service: "Haircut & Styling", date: "08 Dec 2026", status: "Completed" },
      { bookingId: "UC-0942", service: "Beard Grooming", date: "19 Nov 2026", status: "Completed" },
    ],
  },
  {
    id: "cust-2",
    name: "Priya Nair (Demo)",
    mobile: "+91 98765 00102",
    email: "priya.demo@example.com",
    totalVisits: 4,
    lastVisit: "15 Dec 2026",
    notes: "Requests gentle skincare products.",
    history: [
      { bookingId: "UC-1042", service: "Women's Combo — ₹799", date: "29 Dec 2026", status: "Pending" },
      { bookingId: "UC-1011", service: "Facials & Cleanups", date: "15 Dec 2026", status: "Completed" },
    ],
  },
  {
    id: "cust-3",
    name: "Karan Malhotra (Demo)",
    mobile: "+91 98765 00103",
    totalVisits: 3,
    lastVisit: "29 Dec 2026",
    notes: "Walk-in regular for beard shaping.",
    history: [
      { bookingId: "UC-1043", service: "Beard Grooming", date: "29 Dec 2026", status: "Completed" },
      { bookingId: "UC-0985", service: "Men's Combo — ₹649", date: "01 Dec 2026", status: "Completed" },
    ],
  },
  {
    id: "cust-4",
    name: "Anjali Rao (Demo)",
    mobile: "+91 98765 00104",
    email: "anjali.demo@example.com",
    totalVisits: 5,
    lastVisit: "20 Dec 2026",
    notes: "Interested in hair spa follow-up.",
    history: [
      { bookingId: "UC-1044", service: "Facials & Cleanups", date: "29 Dec 2026", status: "Confirmed" },
      { bookingId: "UC-1020", service: "Hair Spa & Hair Care", date: "20 Dec 2026", status: "Completed" },
    ],
  },
  {
    id: "cust-5",
    name: "Vikram Sethi (Demo)",
    mobile: "+91 98765 00105",
    totalVisits: 2,
    lastVisit: "10 Dec 2026",
    notes: "Books Men's Combo monthly.",
    history: [
      { bookingId: "UC-1045", service: "Men's Combo — ₹649", date: "29 Dec 2026", status: "Pending" },
    ],
  },
  {
    id: "cust-6",
    name: "Neha Joshi (Demo)",
    mobile: "+91 98765 00106",
    email: "neha.demo@example.com",
    totalVisits: 4,
    lastVisit: "29 Dec 2026",
    notes: "Prefers weekend afternoon manicure sessions.",
    history: [
      { bookingId: "UC-1046", service: "Manicure & Pedicure", date: "29 Dec 2026", status: "Completed" },
    ],
  },
];

export const INITIAL_STAFF: AdminStaff[] = DEMO_STYLISTS.map((stylist, index) => ({
  id: stylist.id,
  name: stylist.name,
  role: stylist.role,
  specialization: stylist.specialization,
  experience: stylist.experience,
  workingHours: "Demo Hours (Confirm on Launch)",
  availability: index === 1 ? "Busy" : "Available",
  active: true,
  assignedAppointments: index === 0 ? 2 : index === 1 ? 3 : 2,
  image: stylist.image,
  imageAlt: stylist.imageAlt,
}));

export const INITIAL_SERVICES: AdminServiceItem[] = SERVICES.map((service) => ({
  id: service.id,
  name: service.title,
  description: service.description,
  category: service.category,
  price: service.priceLabel,
  duration: "30–60 min (Demo)",
  image: service.image,
  available: true,
}));

export const INITIAL_COMBOS: AdminComboItem[] = COMBO_OFFERS.map((combo) => ({
  id: combo.id,
  name: combo.title,
  description: combo.description,
  category: combo.audience,
  price: combo.price,
  duration: "60–90 min (Demo)",
  image: combo.id === "combo-mens" ? "/images/service-beard.jpg" : "/images/service-facial.jpg",
  includes: [...combo.includes],
  available: true,
}));

export const INITIAL_GALLERY: AdminGalleryItem[] = GALLERY_ITEMS.map((item) => ({
  id: item.id,
  title: item.title,
  category: item.category,
  image: item.image,
  visible: true,
}));

export const INITIAL_REVIEWS: AdminReviewItem[] = [
  {
    id: "rev-1",
    customerName: "Sample Guest A",
    service: "Men's Combo — ₹649",
    rating: 5,
    comment: "Clean, relaxing atmosphere and great value on the complete grooming combo.",
    dateLabel: "Demo Sample",
    status: "Approved",
  },
  {
    id: "rev-2",
    customerName: "Sample Guest B",
    service: "Women's Combo — ₹799",
    rating: 5,
    comment: "Thoughtful service, hygienic setup, and a lovely hair spa and cleanup finish.",
    dateLabel: "Demo Sample",
    status: "Approved",
  },
  {
    id: "rev-3",
    customerName: "Sample Guest C",
    service: "Haircut & Styling",
    rating: 4,
    comment: "Friendly stylist who listened carefully and delivered a neat, natural finish.",
    dateLabel: "Demo Sample",
    status: "Pending",
  },
  {
    id: "rev-4",
    customerName: "Sample Guest D",
    service: "Facials & Cleanups",
    rating: 5,
    comment: "Peaceful ambience and gentle skincare care. Would visit again.",
    dateLabel: "Demo Sample",
    status: "Pending",
  },
  {
    id: "rev-5",
    customerName: "Sample Guest E",
    service: "Threading & Waxing",
    rating: 3,
    comment: "Sample hidden review demonstrating moderation controls.",
    dateLabel: "Demo Sample",
    status: "Hidden",
  },
];

export const INITIAL_ACTIVITY: ActivityLogItem[] = [
  { id: "act-1", message: "Demo booking UC-1042 awaiting confirmation (Women's Combo).", timestamp: "10 min ago", kind: "booking" },
  { id: "act-2", message: "Booking UC-1043 marked Completed by demo staff.", timestamp: "35 min ago", kind: "booking" },
  { id: "act-3", message: "2 sample customer reviews pending moderation.", timestamp: "1 hr ago", kind: "review" },
  { id: "act-4", message: "Combo offers active: Men's ₹649 & Women's ₹799.", timestamp: "Today", kind: "catalog" },
];

export const WEEKLY_APPOINTMENTS_DEMO: ChartDataPoint[] = [
  { label: "Mon", value: 9 },
  { label: "Tue", value: 12 },
  { label: "Wed", value: 11 },
  { label: "Thu", value: 15 },
  { label: "Fri", value: 19 },
  { label: "Sat", value: 24 },
  { label: "Sun", value: 21 },
];

export const REVENUE_TRENDS_DEMO: Record<"daily" | "weekly" | "monthly", ChartDataPoint[]> = {
  daily: [
    { label: "10 AM", value: 1298 },
    { label: "12 PM", value: 2097 },
    { label: "2 PM", value: 1448 },
    { label: "4 PM", value: 2896 },
    { label: "6 PM", value: 3345 },
    { label: "8 PM", value: 1798 },
  ],
  weekly: [
    { label: "Mon", value: 5840 },
    { label: "Tue", value: 7920 },
    { label: "Wed", value: 7150 },
    { label: "Thu", value: 9840 },
    { label: "Fri", value: 12650 },
    { label: "Sat", value: 16480 },
    { label: "Sun", value: 14920 },
  ],
  monthly: [
    { label: "Wk 1", value: 58400 },
    { label: "Wk 2", value: 64200 },
    { label: "Wk 3", value: 71800 },
    { label: "Wk 4", value: 74800 },
  ],
};

export const SERVICE_REVENUE_DEMO: ServiceRevenueRow[] = [
  { service: "Men's Combo — ₹649", bookings: 48, revenue: 31152 },
  { service: "Women's Combo — ₹799", bookings: 36, revenue: 28764 },
  { service: "Haircut & Styling (Est.)", bookings: 41, revenue: 16400 },
  { service: "Hair Spa & Hair Care (Est.)", bookings: 22, revenue: 15400 },
  { service: "Facials & Cleanups (Est.)", bookings: 19, revenue: 13300 },
  { service: "Beard Grooming (Est.)", bookings: 34, revenue: 8500 },
];

export const INITIAL_SETTINGS: SalonSettingsDemo = {
  salonName: SITE_INFO.fullName,
  tagline: SITE_INFO.tagline,
  subtitle: SITE_INFO.subtitle,
  address: CONTACT_INFO.address,
  phone1: CONTACT_INFO.phones[0].display,
  phone2: CONTACT_INFO.phones[1].display,
  openingHoursNote: CONTACT_INFO.hoursNote,
  onlineBookingPreview: true,
};
