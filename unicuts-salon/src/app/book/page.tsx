import type { Metadata } from "next";
import { Suspense } from "react";
import BookingFlowClient from "@/components/booking/BookingFlowClient";

export const metadata: Metadata = {
  title: "Book Appointment | Unicuts Salon",
  description:
    "Reserve your Hair, Skin, or Grooming appointment preview at Unicuts Salon. Choose a combo or individual service, demo stylist, date, and time.",
};

function BookingLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian px-6 text-center text-cream">
      <div>
        <p className="font-serif text-3xl text-gold-light">Unicuts Salon</p>
        <p className="mt-2 text-xs uppercase tracking-[0.26em] text-sand">
          Loading booking experience…
        </p>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<BookingLoadingFallback />}>
      <BookingFlowClient />
    </Suspense>
  );
}
