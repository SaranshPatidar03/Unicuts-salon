"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  COMBO_OFFERS,
  CONTACT_INFO,
  PREFERRED_TIMES,
  SERVICES,
} from "@/data/salonData";
import { CheckIcon, CloseIcon, PhoneIcon } from "./Icons";

export interface BookingSelection {
  kind: "service" | "combo";
  id: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialSelection?: BookingSelection;
  onClose: () => void;
}

interface BookingFormState {
  name: string;
  phone: string;
  selectionKey: string; // e.g. "combo:combo-mens" or "service:haircut-styling"
  date: string;
  preferredTime: string;
  notes: string;
}

function toSelectionKey(selection?: BookingSelection): string {
  if (!selection) return `combo:${COMBO_OFFERS[0].id}`;
  return `${selection.kind}:${selection.id}`;
}

function describeSelection(key: string): string {
  const [kind, id] = key.split(":");
  if (kind === "combo") {
    const combo = COMBO_OFFERS.find((c) => c.id === id);
    return combo ? `${combo.title} — ${combo.price}` : "Combo Offer";
  }
  const service = SERVICES.find((s) => s.id === id);
  return service ? `${service.title} (${service.priceLabel})` : "Service";
}

/*
 * Client-side appointment request preview modal (no backend/database yet).
 * Supports preselecting either a Special Combo Offer or an individual Service.
 */
export default function BookingModal({
  isOpen,
  initialSelection,
  onClose,
}: BookingModalProps) {
  const [form, setForm] = useState<BookingFormState>(() => ({
    name: "",
    phone: "",
    selectionKey: toSelectionKey(initialSelection),
    date: "",
    preferredTime: PREFERRED_TIMES[0],
    notes: "",
  }));
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedLabel = describeSelection(form.selectionKey);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your name so we can prepare your request preview.");
      return;
    }
    if (form.phone.trim().length < 7) {
      setError("Please enter a valid contact phone number.");
      return;
    }
    if (!form.date) {
      setError("Please choose your preferred visit date.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/78 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel elevation-modal relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="glass-chip absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-cream/85 transition-colors hover:border-gold/60 hover:text-gold"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Appointment Preview
            </p>
            <h2
              id="booking-modal-title"
              className="mt-2 font-serif text-3xl text-cream sm:text-4xl"
            >
              Book Your Visit
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-sand">
              Demo booking form — no backend is connected yet. To confirm a
              real slot right away, call{" "}
              <a
                href={CONTACT_INFO.phones[0].href}
                className="font-semibold text-gold-light underline decoration-gold/40 underline-offset-2"
              >
                {CONTACT_INFO.phones[0].display}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-sand/45 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      setForm({ ...form, phone: event.target.value })
                    }
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-sand/45 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-selection"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                >
                  Service or Combo Offer
                </label>
                <select
                  id="booking-selection"
                  value={form.selectionKey}
                  onChange={(event) =>
                    setForm({ ...form, selectionKey: event.target.value })
                  }
                  className="w-full rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
                >
                  <optgroup label="Special Combo Offers">
                    {COMBO_OFFERS.map((combo) => (
                      <option key={combo.id} value={`combo:${combo.id}`}>
                        {combo.title} — {combo.price} ({combo.includes.join(", ")})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Individual Services">
                    {SERVICES.map((service) => (
                      <option key={service.id} value={`service:${service.id}`}>
                        {service.title} ({service.priceLabel})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.date}
                    onChange={(event) =>
                      setForm({ ...form, date: event.target.value })
                    }
                    className="w-full rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="booking-time"
                    value={form.preferredTime}
                    onChange={(event) =>
                      setForm({ ...form, preferredTime: event.target.value })
                    }
                    className="w-full rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
                  >
                    {PREFERRED_TIMES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-cream/85"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  placeholder="Any grooming preferences or questions"
                  className="w-full resize-none rounded-xl border border-charcoal-border bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-sand/45 focus:border-gold focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-400/35 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-cta-gold mt-2 w-full cursor-pointer rounded-full bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian hover:bg-gold-light"
              >
                Preview Appointment Request
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <span className="glass-tinted mx-auto flex h-14 w-14 items-center justify-center rounded-full text-gold-light">
              <CheckIcon className="h-7 w-7" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Preview Ready
            </p>
            <h2
              id="booking-modal-title"
              className="mt-2 font-serif text-3xl text-cream"
            >
              Thank You, {form.name}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-sand">
              This is a frontend preview — online booking submission is not
              active yet. Please call us directly to confirm your slot.
            </p>

            <div className="glass-chip mt-6 rounded-xl p-5 text-left text-sm">
              <div className="flex justify-between gap-4 border-b border-cream/12 pb-2.5">
                <span className="text-sand">Selection</span>
                <span className="text-right font-medium text-cream">
                  {selectedLabel}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2.5">
                <span className="text-sand">Date &amp; Time</span>
                <span className="font-medium text-cream">
                  {form.date} • {form.preferredTime}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={CONTACT_INFO.phones[0].href}
                className="btn-cta-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian hover:bg-gold-light"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {CONTACT_INFO.phones[0].display}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 cursor-pointer rounded-full border border-gold/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold/10"
              >
                Close Preview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
