"use client";

import { BOOKING_STEPS } from "@/data/salonData";
import type { BookingStepNumber } from "@/types/booking";
import { CheckIcon } from "@/components/Icons";

interface BookingProgressProps {
  currentStep: BookingStepNumber;
  onStepClick: (step: BookingStepNumber) => void;
}

export default function BookingProgress({
  currentStep,
  onStepClick,
}: BookingProgressProps) {
  const activeMeta = BOOKING_STEPS[currentStep - 1];
  const progressPercent = ((currentStep - 1) / (BOOKING_STEPS.length - 1)) * 100;

  return (
    <nav aria-label="Booking progress" className="w-full">
      {/* Compact Mobile Summary */}
      <div className="mb-4 flex items-center justify-between text-xs sm:hidden">
        <span className="font-semibold uppercase tracking-[0.2em] text-gold">
          Step {currentStep} of {BOOKING_STEPS.length}
        </span>
        <span className="font-medium text-cream">{activeMeta.label}</span>
      </div>
      <div
        className="mb-6 h-1 w-full overflow-hidden rounded-full bg-charcoal-border sm:hidden"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-gold transition-all duration-500"
          style={{ width: `${Math.max(progressPercent, 8)}%` }}
        />
      </div>

      {/* Desktop & Tablet Stepper — symmetric flex connectors between circles */}
      <ol className="hidden items-start sm:flex">
        {BOOKING_STEPS.map((meta, idx) => {
          const isCompleted = currentStep > meta.number;
          const isCurrent = currentStep === meta.number;
          const isClickable = isCompleted && currentStep !== 6;
          const isLast = idx === BOOKING_STEPS.length - 1;

          return (
            <li
              key={meta.number}
              className={`flex items-start ${isLast ? "flex-none" : "flex-1"}`}
            >
              <button
                type="button"
                disabled={!isClickable}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => isClickable && onStepClick(meta.number)}
                className={`group flex w-16 shrink-0 flex-col items-center gap-2 focus:outline-none ${
                  isClickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300 ${
                    isCompleted
                      ? "border-gold bg-gold text-obsidian group-hover:bg-gold-light"
                      : isCurrent
                      ? "border-gold bg-obsidian text-gold-light shadow-[0_0_0_4px_rgba(201,164,92,0.16)]"
                      : "border-charcoal-border bg-obsidian-soft text-sand/70"
                  }`}
                >
                  {isCompleted ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : (
                    meta.number
                  )}
                </span>

                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isCurrent
                      ? "text-gold-light"
                      : isCompleted
                      ? "text-cream/90"
                      : "text-sand/60"
                  }`}
                >
                  {meta.shortLabel}
                </span>
              </button>

              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`mt-5 h-px flex-1 transition-colors duration-500 ${
                    currentStep > meta.number
                      ? "bg-gold"
                      : "bg-charcoal-border"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
