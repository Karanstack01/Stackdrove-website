"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { CalendarPicker } from "@/components/ui/CalendarPicker";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { TARGET_INDUSTRIES } from "@/data/company";
import {
  DISCOVERY_TIME_SLOTS,
  LEAD_SERVICE_OPTIONS,
} from "@/lib/lead-schema";
import { appendUtmToSource } from "@/lib/utm";
import { SITE_CONFIG } from "@/lib/site-config";

const INDUSTRY_NAMES = [
  ...TARGET_INDUSTRIES.map((i) => i.name),
  "Other",
] as const;

interface DiscoveryContextValue {
  openDiscoveryModal: (defaultService?: string, sourceLabel?: string) => void;
  closeDiscoveryModal: () => void;
}

const DiscoveryCallContext = createContext<DiscoveryContextValue | null>(null);

export function useDiscoveryCall() {
  const ctx = useContext(DiscoveryCallContext);
  if (!ctx) {
    throw new Error(
      "useDiscoveryCall must be used inside <DiscoveryCallProvider>"
    );
  }
  return ctx;
}

interface ModalFormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneNumber: string;
  industry: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTimeSlot: string;
  currentChallenge: string;
  consent: boolean;
  website: string;
}

const INITIAL_FORM: ModalFormState = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  phoneNumber: "",
  industry: "",
  serviceRequired: "General Systems Discovery",
  preferredDate: "",
  preferredTimeSlot: DISCOVERY_TIME_SLOTS[1],
  currentChallenge: "",
  consent: false,
  website: "",
};

export function DiscoveryCallProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const formStartedAtRef = useRef<number>(0);
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [sourceLabel, setSourceLabel] = useState("Discovery Call Modal");
  const [form, setForm] = useState<ModalFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const openDiscoveryModal = useCallback(
    (defaultService?: string, originLabel?: string) => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setSuccess(null);
      setServerError(null);
      setFieldErrors({});
      setDragY(0);
      setDragging(false);
      formStartedAtRef.current = Date.now();
      setSourceLabel(originLabel || "Discovery Call Modal");
      if (defaultService) {
        setForm((prev) => ({ ...prev, serviceRequired: defaultService }));
      }
      setRendered(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setOpen(true));
      });
    },
    []
  );

  const closeDiscoveryModal = useCallback(() => {
    setOpen(false);
    setDragging(false);
    setDragY(0);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setRendered(false);
      closeTimerRef.current = null;
    }, 340);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!rendered) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDiscoveryModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [rendered, closeDiscoveryModal]);

  const onHandleDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartRef.current = e.clientY;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onHandleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientY - dragStartRef.current;
    setDragY(delta > 0 ? delta : 0);
  };

  const onHandleUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientY - dragStartRef.current;
    dragStartRef.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    // Tap (< 8px move) OR glide downward (> 70px) collapses & closes smoothly
    if (delta < 8 || delta > 70) {
      closeDiscoveryModal();
    } else {
      setDragY(0);
    }
  };

  const update = <K extends keyof ModalFormState>(
    key: K,
    value: ModalFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setServerError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          leadType: "discovery_call",
          timezone: "IST (UTC+05:30)",
          sourcePage: appendUtmToSource(
            `${pathname === "/" ? "Home (/)" : pathname} — ${sourceLabel}`
          ),
          formStartedAt: formStartedAtRef.current || undefined,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error || "Unable to submit request. Please try again."
        );
        return;
      }

      setForm(INITIAL_FORM);
      setOpen(false);
      const params = new URLSearchParams({
        ref: String(data.referenceId || ""),
        type: "discovery_call",
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setServerError(
        `Network error. You can also email us at ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  // High-contrast crisp fillable inputs — clear visual boundary & subtle placeholders
  const inputClass = (name: string) =>
    `min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-base font-medium sm:min-h-[42px] sm:text-[13.5px] text-[var(--sd-text)] placeholder:text-[13px] placeholder:font-normal placeholder:text-[var(--sd-muted)]/55 focus:outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ${
      fieldErrors[name]
        ? "sd-field-shake border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 dark:bg-red-950/20"
        : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[0_1px_2px_rgba(18,17,16,0.03)] hover:border-[var(--sd-muted)]/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
    }`;

  const completedSteps = [
    Boolean(form.preferredDate),
    Boolean(form.preferredTimeSlot),
    Boolean(
      form.fullName.trim() &&
        form.businessEmail.trim() &&
        form.companyName.trim() &&
        form.phoneNumber.trim() &&
        form.industry
    ),
    Boolean(form.currentChallenge.trim() && form.consent),
  ];
  const progressPct = Math.round(
    (completedSteps.filter(Boolean).length / completedSteps.length) * 100
  );

  return (
    <DiscoveryCallContext.Provider
      value={{ openDiscoveryModal, closeDiscoveryModal }}
    >
      {children}

      {rendered && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="discovery-modal-title"
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
        >
          {/* Smoothly fading backdrop */}
          <div
            onClick={closeDiscoveryModal}
            className={`absolute inset-0 bg-[var(--sd-backdrop)] backdrop-blur-[6px] transition-opacity duration-300 ease-out ${
              open ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          />

          {/* Smooth slide-up / slide-down bottom-sheet (mobile) & dialog (desktop) */}
          <div
            style={{
              transform: open
                ? `translate3d(0, ${dragY}px, 0)`
                : "translate3d(0, 100%, 0)",
              opacity: open ? Math.max(0.45, 1 - dragY / 380) : 0,
            }}
            className={`no-scrollbar relative max-h-[92svh] w-full max-w-[824px] overflow-y-auto overscroll-contain rounded-t-3xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[var(--sd-shadow-modal)] will-change-transform sm:max-h-[90svh] sm:rounded-2xl ${
              dragging
                ? "transition-none"
                : "transition-[transform,opacity] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
          >
            {/* Hairline top completion bar (GPU scaleX, zero width layout thrash) */}
            <div className="h-1 w-full overflow-hidden bg-[var(--sd-surface-2)]">
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-ink via-brand to-brand-hover transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${Math.max(0.1, progressPct / 100).toFixed(3)})` }}
              />
            </div>

            {/* Centered Gliding Tap/Drag Handle Bar (replaces corner X button) */}
            <div className="sticky top-0 z-20 flex justify-center bg-[var(--sd-surface)]/92 backdrop-blur-sm">
              <button
                type="button"
                onPointerDown={onHandleDown}
                onPointerMove={onHandleMove}
                onPointerUp={onHandleUp}
                onPointerCancel={onHandleUp}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    closeDiscoveryModal();
                  }
                }}
                aria-label="Glide down or click to close booking dialog"
                className="group flex min-h-[38px] w-full cursor-grab touch-none flex-col items-center justify-center gap-0.5 py-2 active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <span className="h-1.5 w-14 rounded-full bg-[var(--sd-border-strong)] transition-[transform,background-color] duration-200 group-hover:scale-x-115 group-hover:bg-brand group-active:bg-brand" />
                <ChevronDown
                  className="h-3.5 w-3.5 text-[var(--sd-muted)]/70 transition-[transform,color] duration-200 group-hover:translate-y-0.5 group-hover:text-brand-text"
                  aria-hidden="true"
                />
              </button>
            </div>

            {success ? (
              <div className="px-8 py-14 text-center">
                <div className="sd-pop-confirm mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-text">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-heading mt-5 text-2xl font-semibold text-[var(--sd-text)]">
                  Discovery Call Requested
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--sd-muted)]">
                  {success.message}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--sd-surface-2)] px-4 py-1.5 text-xs font-medium text-[var(--sd-text)]">
                  <span className="text-[var(--sd-muted)]">Ref:</span>
                  <span className="font-code font-semibold text-brand-text">
                    {success.referenceId}
                  </span>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={closeDiscoveryModal}
                    className="btn-sheen whitespace-nowrap rounded-full bg-brand px-7 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                autoComplete="off"
                className="grid lg:grid-cols-12"
              >
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="dc-website">Website</label>
                  <input
                    id="dc-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </div>

                {/* LEFT RAIL: Minimal Date & Time Selector */}
                <div className="border-b border-[var(--sd-border)] bg-[var(--sd-surface-2)]/65 p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div>
                    <h2
                      id="discovery-modal-title"
                      className="font-heading text-lg font-semibold tracking-tight text-[var(--sd-text)]"
                    >
                      Book a Discovery Call
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                      Free 30-min walkthrough · IST
                    </p>
                  </div>

                  <div className="mt-4">
                    <CalendarPicker
                      value={form.preferredDate}
                      onChange={(iso) => update("preferredDate", iso)}
                      hasError={Boolean(fieldErrors.preferredDate)}
                    />
                    {fieldErrors.preferredDate && (
                      <p className="mt-1 text-xs text-red-500">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[var(--sd-border)] pt-5">
                    <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-[var(--sd-text)]">
                      <Clock className="h-3.5 w-3.5 text-brand-text" aria-hidden="true" />
                      <span>Available times (IST)</span>
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {DISCOVERY_TIME_SLOTS.map((slot) => {
                        const active = form.preferredTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => update("preferredTimeSlot", slot)}
                            className={`min-h-[42px] rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition-[background-color,border-color,color,box-shadow] duration-150 ${
                              active
                                ? "border-brand bg-brand text-brand-ink shadow-sm"
                                : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-brand/50 hover:bg-brand-soft/40"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.preferredTimeSlot && (
                      <p className="mt-2 text-xs text-red-500">
                        {fieldErrors.preferredTimeSlot}
                      </p>
                    )}
                  </div>
                </div>

                {/* RIGHT PANEL: High-Contrast Readable Form */}
                <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                  <div className="space-y-4">
                    <div className="border-b border-[var(--sd-border)] pb-2.5">
                      <h3 className="font-heading text-sm font-semibold text-[var(--sd-text)]">
                        Your details
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                        Fill in your details so we can send the calendar invite.
                      </p>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-2 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dc-fullName"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Full name <span className="text-brand-text">*</span>
                        </label>
                        <input
                          id="dc-fullName"
                          name="sd_contact_fullname"
                          type="text"
                          autoComplete="off"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          data-form-type="other"
                          value={form.fullName}
                          onChange={(e) => update("fullName", e.target.value)}
                          placeholder="Enter your full name"
                          className={inputClass("fullName")}
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-email"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Work email <span className="text-brand-text">*</span>
                        </label>
                        <input
                          id="dc-email"
                          name="sd_contact_email"
                          type="email"
                          autoComplete="off"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          data-form-type="other"
                          value={form.businessEmail}
                          onChange={(e) =>
                            update("businessEmail", e.target.value)
                          }
                          placeholder="name@company.com"
                          className={inputClass("businessEmail")}
                        />
                        {fieldErrors.businessEmail && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.businessEmail}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-company"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Company <span className="text-brand-text">*</span>
                        </label>
                        <input
                          id="dc-company"
                          name="sd_contact_org"
                          type="text"
                          autoComplete="off"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          data-form-type="other"
                          value={form.companyName}
                          onChange={(e) => update("companyName", e.target.value)}
                          placeholder="Your company name"
                          className={inputClass("companyName")}
                        />
                        {fieldErrors.companyName && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.companyName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-phone"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Phone / WhatsApp <span className="text-brand-text">*</span>
                        </label>
                        <input
                          id="dc-phone"
                          name="sd_contact_phone"
                          type="tel"
                          autoComplete="off"
                          data-lpignore="true"
                          data-1p-ignore="true"
                          data-form-type="other"
                          value={form.phoneNumber}
                          onChange={(e) => update("phoneNumber", e.target.value)}
                          placeholder="+91 98765 43210"
                          className={inputClass("phoneNumber")}
                        />
                        {fieldErrors.phoneNumber && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.phoneNumber}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-industry"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Industry <span className="text-brand-text">*</span>
                        </label>
                        <CustomSelect
                          id="dc-industry"
                          value={form.industry}
                          onChange={(v) => update("industry", v)}
                          options={INDUSTRY_NAMES}
                          placeholder="Select industry"
                          hasError={Boolean(fieldErrors.industry)}
                        />
                        {fieldErrors.industry && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.industry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-service"
                          className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                        >
                          Topic <span className="text-brand-text">*</span>
                        </label>
                        <CustomSelect
                          id="dc-service"
                          value={form.serviceRequired}
                          onChange={(v) => update("serviceRequired", v)}
                          options={LEAD_SERVICE_OPTIONS}
                          placeholder="Select topic"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="dc-challenge"
                        className="mb-1.5 block text-xs font-semibold text-[var(--sd-text)]"
                      >
                        What should we look at? <span className="text-brand-text">*</span>
                      </label>
                      <textarea
                        id="dc-challenge"
                        name="sd_contact_notes"
                        rows={3}
                        autoComplete="off"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        value={form.currentChallenge}
                        onChange={(e) =>
                          update("currentChallenge", e.target.value)
                        }
                        placeholder="Briefly describe your workflow, spreadsheet, or system need..."
                        className={`${inputClass("currentChallenge")} resize-none`}
                      />
                      {fieldErrors.currentChallenge && (
                        <p className="mt-1 text-xs text-red-500">
                          {fieldErrors.currentChallenge}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 py-1 text-xs leading-relaxed text-[var(--sd-muted)]">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => update("consent", e.target.checked)}
                          className="h-4 w-4 shrink-0 rounded border-[var(--sd-border-strong)] accent-brand"
                        />
                        <span>
                          I agree to be contacted per the{" "}
                          <Link
                            href="/privacy"
                            onClick={closeDiscoveryModal}
                            className="font-medium text-ink underline underline-offset-2"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>
                      {fieldErrors.consent && (
                        <p className="mt-1 text-xs text-red-500">
                          {fieldErrors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Minimal Submit Footer */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-brand-ink shadow-sm transition-colors hover:bg-brand-hover disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                          <span>Confirming…</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Confirm Discovery Call</span>
                        </>
                      )}
                    </button>
                    <p className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-[var(--sd-muted)]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-text" aria-hidden="true" />
                      <span>Reply in 1 business day</span>
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </DiscoveryCallContext.Provider>
  );
}
