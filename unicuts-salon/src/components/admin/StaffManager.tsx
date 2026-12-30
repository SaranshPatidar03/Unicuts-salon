"use client";

import type { AdminStaff } from "@/types/admin";
import SalonImage from "@/components/SalonImage";

interface StaffManagerProps {
  staff: AdminStaff[];
  onToggleActive: (id: string) => void;
  onChangeAvailability: (id: string, availability: AdminStaff["availability"]) => void;
}

const AVAIL_BADGE: Record<AdminStaff["availability"], string> = {
  Available: "border-emerald-400/35 bg-emerald-500/12 text-emerald-200",
  Busy: "border-amber-400/35 bg-amber-500/12 text-amber-200",
  "On Leave": "border-red-400/35 bg-red-500/12 text-red-200",
};

export default function StaffManager({
  staff,
  onToggleActive,
  onChangeAvailability,
}: StaffManagerProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gold/25 bg-gold/8 px-4 py-3 text-xs text-gold-light">
        <strong>Demonstration Data:</strong> Staff profiles, working hours, and
        availability toggles below are simulated placeholders.
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {staff.map((member) => (
          <article
            key={member.id}
            className={`elevation-card overflow-hidden rounded-2xl border bg-obsidian-soft ${
              member.active
                ? "border-charcoal-border hover:border-gold/50"
                : "border-charcoal-border/60 opacity-70"
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
              <SalonImage
                src={member.image}
                alt={member.imageAlt}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top"
                fallbackLabel={member.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <span
                className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm ${AVAIL_BADGE[member.availability]}`}
              >
                {member.availability}
              </span>
              <span className="glass-chip absolute right-3 top-3 rounded-full border-gold/35 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-cream">
                {member.active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <h3 className="font-serif text-2xl text-cream">{member.name}</h3>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold">
                  {member.experience}
                </p>
                <p className="mt-2 text-xs text-sand">{member.specialization}</p>
              </div>

              <div className="space-y-1.5 border-y border-charcoal-border py-3 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-sand">Working Hours</span>
                  <span className="text-right text-cream/90">{member.workingHours}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-sand">Assigned Appts</span>
                  <span className="font-semibold text-gold-light">
                    {member.assignedAppointments}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <select
                  aria-label={`Availability for ${member.name}`}
                  value={member.availability}
                  onChange={(e) =>
                    onChangeAvailability(
                      member.id,
                      e.target.value as AdminStaff["availability"]
                    )
                  }
                  className="flex-1 rounded-xl border border-charcoal-border bg-obsidian px-3 py-2 text-xs text-cream focus:border-gold focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="On Leave">On Leave</option>
                </select>

                <button
                  type="button"
                  onClick={() => onToggleActive(member.id)}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    member.active
                      ? "border-red-400/35 bg-red-500/10 text-red-200 hover:bg-red-500/20"
                      : "border-emerald-400/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                  }`}
                >
                  {member.active ? "Deactivate" : "Activate"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
