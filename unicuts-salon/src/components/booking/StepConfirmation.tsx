"use client";

import Link from "next/link";
import { CONTACT_INFO } from "@/data/salonData";
import type { BookingConfirmation } from "@/types/booking";
import { CheckIcon, PhoneIcon } from "@/components/Icons";

interface StepConfirmationProps {
  confirmation: BookingConfirmation;
  onStartOver: () => void;
}

export default function StepConfirmation({
  confirmation,
  onStartOver,
}: StepConfirmationProps) {
  const primaryPhone = CONTACT_INFO.phones[0]; // +91 98966 11331

  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="glass-tinted mx-auto flex h-16 w-16 items-center justify-center rounded-full text-gold-light">
        <CheckIcon className="h-8 w-8" />
      </span>

      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
        Step 6 of 6 • {confirmation.referenceCode}
      </p>

      <h2 className="mt-2 font-serif text-4xl text-cream sm:text-5xl">
        Booking Preview Completed
      </h2>

      {/* Required transparent notice */}
      <div
        role="status"
        className="mx-auto mt-6 rounded-2xl border border-gold/40 bg-gold/10 px-6 py-4 text-sm font-medium text-gold-light"
      >
        Booking preview completed. No appointment has been submitted.
      </div>

      <p className="mt-4 text-sm leading-relaxed text-sand">
        To confirm a real appointment with Unicuts Salon, please call us
        directly at{" "}
        <a
          href={CONTACT_INFO.phones[0].href}
          className="font-semibold text-gold-light underline decoration-gold/40 underline-offset-2"
        >
          {CONTACT_INFO.phones[0].display}
        </a>{" "}
        or{" "}
        <a
          href={CONTACT_INFO.phones[1].href}
          className="font-semibold text-gold-light underline decoration-gold/40 underline-offset-2"
        >
          {CONTACT_INFO.phones[1].display}
        </a>
        .
      </p>

      {/* Summary Card */}
      <div className="mt-8 rounded-2xl border border-charcoal-border bg-obsidian-soft p-6 text-left shadow-[var(--shadow-card)] sm:p-8">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          Booking Summary
        </h3>
        <dl className="mt-5 divide-y divide-charcoal-border text-sm">
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Service / Combo</dt>
            <dd className="text-right font-medium text-cream">
              {confirmation.item.title}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Price</dt>
            <dd className="font-medium text-gold-light">
              {confirmation.item.priceLabel}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Preferred Stylist</dt>
            <dd className="text-right font-medium text-cream">
              {confirmation.stylistName}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Date</dt>
            <dd className="font-medium text-cream">
              {confirmation.dateFormatted}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Time (Demo Slot)</dt>
            <dd className="font-medium text-cream">{confirmation.timeLabel}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Customer</dt>
            <dd className="text-right font-medium text-cream">
              {confirmation.customer.fullName}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-3">
            <dt className="text-sand">Mobile Number</dt>
            <dd className="font-medium text-cream">
              {confirmation.customer.mobile}
            </dd>
          </div>
          {confirmation.customer.email && (
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt className="text-sand">Email</dt>
              <dd className="font-medium text-cream">
                {confirmation.customer.email}
              </dd>
            </div>
          )}
          {confirmation.customer.notes && (
            <div className="py-3">
              <dt className="text-sand">Notes</dt>
              <dd className="mt-1 italic text-cream/90">
                &ldquo;{confirmation.customer.notes}&rdquo;
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* Primary actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <a
          href={primaryPhone.href}
          className="btn-cta-gold inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian hover:bg-gold-light"
        >
          <PhoneIcon className="h-4 w-4" />
          <span>Call {primaryPhone.display}</span>
        </a>
        <a
          href={CONTACT_INFO.phones[1].href}
          className="glass-chip inline-flex items-center justify-center gap-2 rounded-full border-gold/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light transition-colors hover:border-gold hover:text-cream"
        >
          <PhoneIcon className="h-4 w-4" />
          <span>Call {CONTACT_INFO.phones[1].display}</span>
        </a>
        <Link
          href="/"
          className="glass-chip inline-flex items-center justify-center rounded-full border-cream/25 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition-colors hover:border-gold hover:text-gold-light"
        >
          Return to Home
        </Link>
      </div>

      <button
        type="button"
        onClick={onStartOver}
        className="mt-5 cursor-pointer text-xs uppercase tracking-[0.2em] text-sand underline decoration-gold/30 underline-offset-4 transition-colors hover:text-gold-light"
      >
        Start Another Preview
      </button>
    </div>
  );
}
