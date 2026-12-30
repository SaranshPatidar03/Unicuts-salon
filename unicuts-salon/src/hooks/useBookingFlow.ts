"use client";

import { useCallback, useMemo, useState } from "react";
import { NO_PREFERENCE_STYLIST_ID } from "@/data/salonData";
import {
  findBookingItem,
  getDemoTimeSlots,
  submitBookingPreview,
  validateCustomerDetails,
} from "@/lib/bookingService";
import type {
  BookingConfirmation,
  BookingDraft,
  BookingItemOption,
  BookingStepNumber,
  BookingValidationErrors,
  CustomerDetails,
} from "@/types/booking";

interface UseBookingFlowOptions {
  initialKind?: string | null;
  initialId?: string | null;
}

const EMPTY_CUSTOMER: CustomerDetails = {
  fullName: "",
  mobile: "",
  email: "",
  notes: "",
};

/*
 * Encapsulates multi-step booking state, validation, and transitions so UI
 * components stay focused purely on presentation and accessibility.
 */
export function useBookingFlow({
  initialKind = null,
  initialId = null,
}: UseBookingFlowOptions = {}) {
  const [step, setStep] = useState<BookingStepNumber>(1);
  const [draft, setDraft] = useState<BookingDraft>(() => ({
    selectedItem: findBookingItem(initialKind, initialId),
    stylistId: NO_PREFERENCE_STYLIST_ID,
    date: "",
    timeSlotId: "",
    customer: EMPTY_CUSTOMER,
  }));
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = useMemo(() => getDemoTimeSlots(draft.date), [draft.date]);

  const selectItem = useCallback((item: BookingItemOption) => {
    setDraft((prev) => ({ ...prev, selectedItem: item }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }, []);

  const selectStylist = useCallback((stylistId: string) => {
    setDraft((prev) => ({ ...prev, stylistId }));
    setErrors((prev) => ({ ...prev, stylist: undefined }));
  }, []);

  const selectDate = useCallback((isoDate: string) => {
    const nextSlots = getDemoTimeSlots(isoDate);
    setDraft((prev) => {
      const stillAvailable = nextSlots.some(
        (slot) => slot.id === prev.timeSlotId && slot.available
      );
      return {
        ...prev,
        date: isoDate,
        timeSlotId: stillAvailable ? prev.timeSlotId : "",
      };
    });
    setErrors((prev) => ({ ...prev, dateTime: undefined }));
  }, []);

  const selectTimeSlot = useCallback((timeSlotId: string) => {
    setDraft((prev) => ({ ...prev, timeSlotId }));
    setErrors((prev) => ({ ...prev, dateTime: undefined }));
  }, []);

  const updateCustomer = useCallback(
    <K extends keyof CustomerDetails>(field: K, value: CustomerDetails[K]) => {
      setDraft((prev) => ({
        ...prev,
        customer: { ...prev.customer, [field]: value },
      }));
      if (field === "fullName" || field === "mobile" || field === "email") {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    []
  );

  const validateCurrentStep = useCallback(
    (targetStep: BookingStepNumber): boolean => {
      if (targetStep === 1 && !draft.selectedItem) {
        setErrors({ service: "Please choose a service or combo package to continue." });
        return false;
      }

      if (targetStep === 3) {
        if (!draft.date) {
          setErrors({ dateTime: "Please select a preferred date on the calendar." });
          return false;
        }
        const chosen = timeSlots.find((s) => s.id === draft.timeSlotId);
        if (!chosen || !chosen.available) {
          setErrors({ dateTime: "Please select an available time slot." });
          return false;
        }
      }

      if (targetStep === 4) {
        const customerErrors = validateCustomerDetails(draft.customer);
        if (Object.keys(customerErrors).length > 0) {
          setErrors(customerErrors);
          return false;
        }
      }

      setErrors({});
      return true;
    },
    [draft, timeSlots]
  );

  const nextStep = useCallback(() => {
    if (!validateCurrentStep(step)) return;
    setStep((prev) => (prev < 5 ? ((prev + 1) as BookingStepNumber) : prev));
  }, [step, validateCurrentStep]);

  const prevStep = useCallback(() => {
    setErrors({});
    setStep((prev) => (prev > 1 ? ((prev - 1) as BookingStepNumber) : prev));
  }, []);

  const goToStep = useCallback(
    (target: BookingStepNumber) => {
      if (target === 6) return;
      if (target < step) {
        setErrors({});
        setStep(target);
      }
    },
    [step]
  );

  const confirmPreview = useCallback(async () => {
    if (!validateCurrentStep(1)) {
      setStep(1);
      return;
    }
    if (!validateCurrentStep(3)) {
      setStep(3);
      return;
    }
    if (!validateCurrentStep(4)) {
      setStep(4);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBookingPreview(draft);
      setConfirmation(result);
      setStep(6);
    } finally {
      setIsSubmitting(false);
    }
  }, [draft, validateCurrentStep]);

  const resetBooking = useCallback(() => {
    setDraft({
      selectedItem: null,
      stylistId: NO_PREFERENCE_STYLIST_ID,
      date: "",
      timeSlotId: "",
      customer: EMPTY_CUSTOMER,
    });
    setErrors({});
    setConfirmation(null);
    setStep(1);
  }, []);

  return {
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
  };
}
