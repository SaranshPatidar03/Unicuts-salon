"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CONTACT_INFO, SITE_INFO } from "@/data/salonData";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  PhoneIcon,
  ScissorsIcon,
} from "@/components/Icons";
import LiquidGlassFilter from "@/components/LiquidGlassFilter";
import BookingProgress from "./BookingProgress";
import StepConfirmation from "./StepConfirmation";
import StepCustomerDetails from "./StepCustomerDetails";
import StepDateTime from "./StepDateTime";
import StepReviewBooking from "./StepReviewBooking";
import StepSelectService from "./StepSelectService";
import StepSelectStylist from "./StepSelectStylist";

export default function BookingFlowClient() {
  const searchParams = useSearchParams();
  const initialKind = searchParams.get("type");
  const initialId = searchParams.get("id");

  const {
    step,
    draft,
    errors,
    timeSlots,
    confirmation,
    isSubmitting,
    selectItem,
    selectStylist,
    selectDate,
    selectTimeSlot,
    updateCustomer,
    nextStep,
    prevStep,
    goToStep,
    confirmPreview,
    resetBooking,
  } = useBookingFlow({ initialKind, initialId });

  const handleContinue = () => {
    if (step === 5) {
      void confirmPreview();
    } else {
      nextStep();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    prevStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-obsidian text-cream">
      <LiquidGlassFilter />

      {/* Minimal luxury header */}
      <header className="sticky top-0 z-40">
        <div
          aria-hidden="true"
          className="glass-nav-scrolled pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="nimbus-nav__refract opacity-50" />
        </div>
        <div className="relative z-10 mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-obsidian-soft/80 text-gold transition-colors group-hover:bg-gold group-hover:text-obsidian">
              <ScissorsIcon className="h-4 w-4" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-semibold tracking-wide text-cream">
                {SITE_INFO.brandName}
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.32em] text-gold">
                {SITE_INFO.brandSuffix}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.phones[0].href}
              className="glass-chip inline-flex items-center gap-2 rounded-full border-gold/35 px-4 py-2 text-xs font-medium text-gold-light transition-colors hover:border-gold hover:text-cream"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {CONTACT_INFO.phones[0].display}
              </span>
              <span className="sm:hidden">Call</span>
            </a>

            <Link
              href="/"
              className="text-xs font-medium uppercase tracking-[0.18em] text-sand transition-colors hover:text-gold-light"
            >
              ← Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Page Heading */}
        <div className="mb-10 text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
            <span>{SITE_INFO.fullName}</span>
            <span className="hidden sm:inline" aria-hidden="true">•</span>
            <span>{SITE_INFO.subtitle}</span>
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-cream sm:text-5xl">
            Book an Appointment
          </h1>
        </div>

        {/* Progress Indicator */}
        <div className="mb-10">
          <BookingProgress currentStep={step} onStepClick={goToStep} />
        </div>

        {/* Active Step Content */}
        <div
          key={step}
          className="animate-dropdown-reveal rounded-3xl border border-charcoal-border bg-gradient-to-b from-obsidian-soft to-obsidian p-6 shadow-[var(--shadow-elevated)] sm:p-10"
        >
          {step === 1 && (
            <StepSelectService
              selectedItem={draft.selectedItem}
              error={errors.service}
              onSelect={selectItem}
            />
          )}

          {step === 2 && (
            <StepSelectStylist
              selectedStylistId={draft.stylistId}
              onSelect={selectStylist}
            />
          )}

          {step === 3 && (
            <StepDateTime
              selectedDate={draft.date}
              selectedTimeSlotId={draft.timeSlotId}
              timeSlots={timeSlots}
              error={errors.dateTime}
              onSelectDate={selectDate}
              onSelectTimeSlot={selectTimeSlot}
            />
          )}

          {step === 4 && (
            <StepCustomerDetails
              customer={draft.customer}
              errors={errors}
              onChange={updateCustomer}
            />
          )}

          {step === 5 && (
            <StepReviewBooking
              draft={draft}
              timeSlots={timeSlots}
              onEditStep={goToStep}
            />
          )}

          {step === 6 && confirmation && (
            <StepConfirmation
              confirmation={confirmation}
              onStartOver={resetBooking}
            />
          )}

          {/* Bottom Step Navigation Bar */}
          {step < 6 && (
            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gold/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className="glass-chip inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-charcoal-border px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-colors hover:border-gold/55 hover:text-gold-light disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeftIcon className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleContinue}
                className="btn-cta-gold group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian hover:bg-gold-light disabled:opacity-60"
              >
                <span>
                  {step === 5 ? "Complete Booking Preview" : "Continue"}
                </span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
