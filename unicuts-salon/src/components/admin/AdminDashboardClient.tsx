"use client";

import { useState } from "react";
import {
  ADMIN_NAV_ITEMS,
  INITIAL_ACTIVITY,
  INITIAL_APPOINTMENTS,
  INITIAL_COMBOS,
  INITIAL_CUSTOMERS,
  INITIAL_GALLERY,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_STAFF,
} from "@/data/adminDemo";
import type {
  ActivityLogItem,
  AdminAppointment,
  AdminComboItem,
  AdminGalleryItem,
  AdminReviewItem,
  AdminSectionId,
  AdminServiceItem,
  AppointmentStatus,
  ReviewModerationStatus,
  SalonSettingsDemo,
} from "@/types/admin";
import { MenuIcon } from "@/components/Icons";
import AdminOverview from "./AdminOverview";
import AdminSidebar from "./AdminSidebar";
import AppointmentsManager from "./AppointmentsManager";
import CatalogManager from "./CatalogManager";
import CustomersManager from "./CustomersManager";
import { GalleryManager, ReviewsManager } from "./GalleryReviewsManager";
import RevenueView from "./RevenueView";
import SettingsView from "./SettingsView";
import StaffManager from "./StaffManager";

export default function AdminDashboardClient() {
  const [section, setSection] = useState<AdminSectionId>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [combos, setCombos] = useState(INITIAL_COMBOS);
  const [gallery, setGallery] = useState(INITIAL_GALLERY);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [settings, setSettings] = useState<SalonSettingsDemo>(INITIAL_SETTINGS);
  const [activity, setActivity] = useState<ActivityLogItem[]>(INITIAL_ACTIVITY);

  const pushFeedback = (message: string, kind: ActivityLogItem["kind"]) => {
    setActivity((prev) => [
      { id: `act-${Date.now()}`, message, timestamp: "Just now", kind },
      ...prev.slice(0, 11),
    ]);
    setToast(message);
    window.setTimeout(() => setToast((curr) => (curr === message ? null : curr)), 3200);
  };

  const activeNav = ADMIN_NAV_ITEMS.find((item) => item.id === section);

  const handleUpdateApptStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev: AdminAppointment[]) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    pushFeedback(`Demo: ${id} marked ${status}.`, "booking");
  };

  const handleRescheduleAppt = (id: string, date: string, time: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, date, time, status: "Confirmed" } : a))
    );
    pushFeedback(`Demo: ${id} rescheduled to ${date} • ${time}.`, "booking");
  };

  const handleUpdateCustomerNotes = (id: string, notes: string) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, notes } : c)));
    pushFeedback("Demo: customer notes updated locally.", "booking");
  };

  const handleToggleStaffActive = (id: string) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
    pushFeedback("Demo: staff active status updated.", "staff");
  };

  const handleChangeStaffAvailability = (
    id: string,
    availability: "Available" | "Busy" | "On Leave"
  ) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, availability } : s))
    );
    pushFeedback(`Demo: staff availability set to ${availability}.`, "staff");
  };

  const handleSaveService = (item: AdminServiceItem, isNew: boolean) => {
    setServices((prev) =>
      isNew ? [item, ...prev] : prev.map((s) => (s.id === item.id ? item : s))
    );
    pushFeedback(`Demo: service "${item.name}" ${isNew ? "added" : "updated"}.`, "catalog");
  };

  const handleSaveCombo = (item: AdminComboItem, isNew: boolean) => {
    setCombos((prev) =>
      isNew ? [item, ...prev] : prev.map((c) => (c.id === item.id ? item : c))
    );
    pushFeedback(`Demo: combo "${item.name}" ${isNew ? "added" : "updated"}.`, "catalog");
  };

  const handleAddGallery = (item: AdminGalleryItem) => {
    setGallery((prev) => [item, ...prev]);
    pushFeedback(`Demo: gallery item "${item.title}" added.`, "catalog");
  };

  const handleModerateReview = (id: string, status: ReviewModerationStatus) => {
    setReviews((prev: AdminReviewItem[]) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    pushFeedback(`Demo: review marked ${status}.`, "review");
  };

  return (
    <div className="flex min-h-screen bg-obsidian text-cream">
      <AdminSidebar
        activeSection={section}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onSelect={setSection}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 border-b border-gold/15 bg-obsidian/92 backdrop-blur-md">
          <div className="flex h-20 items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open admin navigation"
                className="glass-chip flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-cream hover:text-gold lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
                  Unicuts Salon • Admin Prototype
                </p>
                <h1 className="truncate font-serif text-2xl text-cream sm:text-3xl">
                  {activeNav?.label ?? "Dashboard"}
                </h1>
              </div>
            </div>

            <span className="glass-tinted hidden shrink-0 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light sm:inline-flex">
              Demo Data • No Auth / DB
            </span>
          </div>
        </header>

        {/* Main View Area */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-7 sm:px-8 sm:py-9">
          {section === "dashboard" && (
            <AdminOverview
              appointments={appointments}
              customers={customers}
              staff={staff}
              activity={activity}
              onNavigate={setSection}
            />
          )}

          {section === "appointments" && (
            <AppointmentsManager
              appointments={appointments}
              onUpdateStatus={handleUpdateApptStatus}
              onReschedule={handleRescheduleAppt}
            />
          )}

          {section === "customers" && (
            <CustomersManager
              customers={customers}
              onUpdateNotes={handleUpdateCustomerNotes}
            />
          )}

          {section === "staff" && (
            <StaffManager
              staff={staff}
              onToggleActive={handleToggleStaffActive}
              onChangeAvailability={handleChangeStaffAvailability}
            />
          )}

          {section === "services" && (
            <CatalogManager
              mode="services"
              items={services}
              onSave={(item, isNew) =>
                handleSaveService(item as AdminServiceItem, isNew)
              }
              onDelete={(id) => {
                setServices((prev) => prev.filter((s) => s.id !== id));
                pushFeedback("Demo: service removed locally.", "catalog");
              }}
              onToggleAvailable={(id) => {
                setServices((prev) =>
                  prev.map((s) =>
                    s.id === id ? { ...s, available: !s.available } : s
                  )
                );
                pushFeedback("Demo: service availability toggled.", "catalog");
              }}
            />
          )}

          {section === "combos" && (
            <CatalogManager
              mode="combos"
              items={combos}
              onSave={(item, isNew) =>
                handleSaveCombo(
                  {
                    ...(item as AdminComboItem),
                    includes: item.includes ?? [],
                  },
                  isNew
                )
              }
              onDelete={(id) => {
                setCombos((prev) => prev.filter((c) => c.id !== id));
                pushFeedback("Demo: combo offer removed locally.", "catalog");
              }}
              onToggleAvailable={(id) => {
                setCombos((prev) =>
                  prev.map((c) =>
                    c.id === id ? { ...c, available: !c.available } : c
                  )
                );
                pushFeedback("Demo: combo availability toggled.", "catalog");
              }}
            />
          )}

          {section === "gallery" && (
            <GalleryManager
              items={gallery}
              onAdd={handleAddGallery}
              onToggleVisible={(id) => {
                setGallery((prev) =>
                  prev.map((g) => (g.id === id ? { ...g, visible: !g.visible } : g))
                );
                pushFeedback("Demo: gallery visibility updated.", "catalog");
              }}
              onDelete={(id) => {
                setGallery((prev) => prev.filter((g) => g.id !== id));
                pushFeedback("Demo: gallery item removed locally.", "catalog");
              }}
            />
          )}

          {section === "reviews" && (
            <ReviewsManager
              reviews={reviews}
              onSetStatus={handleModerateReview}
              onDelete={(id) => {
                setReviews((prev) => prev.filter((r) => r.id !== id));
                pushFeedback("Demo: review removed locally.", "review");
              }}
            />
          )}

          {section === "revenue" && <RevenueView />}

          {section === "settings" && (
            <SettingsView
              settings={settings}
              onSave={(next) => {
                setSettings(next);
                pushFeedback("Demo: salon settings saved locally.", "settings");
              }}
            />
          )}
        </main>
      </div>

      {/* Floating Glass Action Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="glass-panel elevation-modal fixed bottom-5 right-5 z-50 rounded-xl border-gold/40 px-5 py-3 text-xs font-medium text-gold-light"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
