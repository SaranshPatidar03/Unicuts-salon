"use client";

import type {
  BookingValidationErrors,
  CustomerDetails,
} from "@/types/booking";

interface StepCustomerDetailsProps {
  customer: CustomerDetails;
  errors: BookingValidationErrors;
  onChange: <K extends keyof CustomerDetails>(
    field: K,
    value: CustomerDetails[K]
  ) => void;
}

export default function StepCustomerDetails({
  customer,
  errors,
  onChange,
}: StepCustomerDetailsProps) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
          Step 4 of 6
        </p>
        <h2 className="mt-2 font-serif text-3xl text-cream sm:text-4xl">
          Your Details
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-sand">
          Enter your details to preview your booking summary. No information is
          sent to a server in this demo phase.
        </p>
      </div>

      <div className="rounded-2xl border border-charcoal-border bg-obsidian-soft p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="customer-full-name"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-cream/90"
            >
              Full Name <span className="text-gold">*</span>
            </label>
            <input
              id="customer-full-name"
              type="text"
              autoComplete="name"
              value={customer.fullName}
              onChange={(event) => onChange("fullName", event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "err-full-name" : undefined}
              placeholder="e.g. Rohan Verma"
              className={`w-full rounded-xl border bg-obsidian px-4 py-3.5 text-sm text-cream placeholder:text-sand/45 focus:outline-none ${
                errors.fullName
                  ? "border-red-400/70 focus:border-red-400"
                  : "border-charcoal-border focus:border-gold"
              }`}
            />
            {errors.fullName && (
              <p id="err-full-name" role="alert" className="mt-1.5 text-xs text-red-300">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="customer-mobile"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-cream/90"
            >
              Mobile Number <span className="text-gold">*</span>
            </label>
            <input
              id="customer-mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={customer.mobile}
              onChange={(event) => onChange("mobile", event.target.value)}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? "err-mobile" : "hint-mobile"}
              placeholder="+91 98765 43210"
              className={`w-full rounded-xl border bg-obsidian px-4 py-3.5 text-sm text-cream placeholder:text-sand/45 focus:outline-none ${
                errors.mobile
                  ? "border-red-400/70 focus:border-red-400"
                  : "border-charcoal-border focus:border-gold"
              }`}
            />
            {errors.mobile ? (
              <p id="err-mobile" role="alert" className="mt-1.5 text-xs text-red-300">
                {errors.mobile}
              </p>
            ) : (
              <p id="hint-mobile" className="mt-1.5 text-[11px] text-sand/70">
                10-digit Indian mobile number (with or without +91).
              </p>
            )}
          </div>
        </div>

        {/* Optional Email */}
        <div className="mt-5">
          <label
            htmlFor="customer-email"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-cream/90"
          >
            Email <span className="text-[10px] font-normal text-sand">(Optional)</span>
          </label>
          <input
            id="customer-email"
            type="email"
            autoComplete="email"
            value={customer.email}
            onChange={(event) => onChange("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-obsidian px-4 py-3.5 text-sm text-cream placeholder:text-sand/45 focus:outline-none ${
              errors.email
                ? "border-red-400/70 focus:border-red-400"
                : "border-charcoal-border focus:border-gold"
            }`}
          />
          {errors.email && (
            <p id="err-email" role="alert" className="mt-1.5 text-xs text-red-300">
              {errors.email}
            </p>
          )}
        </div>

        {/* Optional Notes */}
        <div className="mt-5">
          <label
            htmlFor="customer-notes"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-cream/90"
          >
            Additional Notes{" "}
            <span className="text-[10px] font-normal text-sand">(Optional)</span>
          </label>
          <textarea
            id="customer-notes"
            rows={3}
            value={customer.notes}
            onChange={(event) => onChange("notes", event.target.value)}
            placeholder="Any styling preferences, skin concerns, or questions..."
            className="w-full resize-none rounded-xl border border-charcoal-border bg-obsidian px-4 py-3.5 text-sm text-cream placeholder:text-sand/45 focus:border-gold focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
