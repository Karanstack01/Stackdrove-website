"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send, Trash2 } from "lucide-react";
import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { TARGET_INDUSTRIES } from "@/data/company";
import { LEAD_SERVICE_OPTIONS } from "@/lib/lead-schema";
import { SITE_CONFIG } from "@/lib/site-config";
import { appendUtmToSource } from "@/lib/utm";

const INDUSTRY_NAMES = [
  ...TARGET_INDUSTRIES.map((i) => i.name),
  "Other",
] as const;

interface FormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneNumber: string;
  industry: string;
  serviceRequired: string;
  currentChallenge: string;
  additionalRequirements: string;
  consent: boolean;
  website: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  phoneNumber: "",
  industry: "",
  serviceRequired: "",
  currentChallenge: "",
  additionalRequirements: "",
  consent: false,
  website: "",
};

export function ContactForm() {
  const pathname = usePathname();
  const router = useRouter();
  const formStartedAtRef = useRef<number>(0);
  const { openDiscoveryModal } = useDiscoveryCall();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const isDirty = Boolean(
    form.fullName ||
      form.businessEmail ||
      form.companyName ||
      form.phoneNumber ||
      form.currentChallenge ||
      form.additionalRequirements
  );

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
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
          leadType: "business_inquiry",
          timezone: "IST (UTC+05:30)",
          sourcePage: appendUtmToSource(
            `${pathname === "/" ? "Home (/)" : pathname || "/contact"} — Business Inquiry Form`
          ),
          formStartedAt: formStartedAtRef.current || undefined,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error || "Unable to submit inquiry right now. Please try again."
        );
        return;
      }

      setForm(INITIAL_STATE);
      formStartedAtRef.current = Date.now();
      const params = new URLSearchParams({
        ref: String(data.referenceId || ""),
        type: "business_inquiry",
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setServerError(
        `Network error while sending inquiry. You can email us directly at ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="glass-light rounded-3xl p-8 sm:p-10">
        <div className="sd-pop-confirm flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-heading mt-5 text-2xl font-semibold text-[var(--sd-text)]">
          Inquiry submitted successfully
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--sd-muted)]">
          {success.message}
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)] px-4 py-2 text-xs font-semibold text-[var(--sd-text)]">
          <span>Reference ID:</span>
          <span className="font-code font-semibold text-[var(--sd-accent)]">
            {success.referenceId}
          </span>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="rounded-full bg-[var(--sd-secondary)] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            Submit Another Inquiry
          </button>
          <button
            type="button"
            onClick={() =>
              openDiscoveryModal(undefined, "Contact Success — Discovery Call")
            }
            className="rounded-full bg-[var(--sd-accent)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--sd-accent-hover)]"
          >
            Book a Discovery Call
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (name: string) =>
    `min-h-[44px] w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--sd-text)] placeholder:text-[var(--sd-muted)]/70 focus:outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ${
      fieldErrors[name]
        ? "sd-field-shake border-red-500 bg-[var(--sd-input-bg)] focus:border-red-600 focus:ring-2 focus:ring-red-500/20"
        : "border-[var(--sd-border-strong)] bg-[var(--sd-input-bg)] focus:border-brand focus:bg-[var(--sd-surface)] focus:ring-2 focus:ring-brand/15"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-light rounded-3xl p-6 sm:p-8"
    >
      <div className="mb-6">
        <h2 className="font-heading text-2xl font-semibold text-[var(--sd-text)]">
          Business Inquiry Form
        </h2>
        <p className="mt-1.5 text-sm text-[var(--sd-muted)]">
          Share the operational challenge or system you&apos;d like to evaluate.
          Validated securely and saved straight to StackDrove&apos;s lead sheet.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Your full name"
            className={inputClass("fullName")}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            required
            value={form.businessEmail}
            onChange={(e) => update("businessEmail", e.target.value)}
            placeholder="you@company.com"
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
            htmlFor="companyName"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            required
            value={form.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder="Your organization"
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
            htmlFor="phoneNumber"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Phone Number *
          </label>
          <input
            id="phoneNumber"
            type="tel"
            required
            value={form.phoneNumber}
            onChange={(e) => update("phoneNumber", e.target.value)}
            placeholder="+91 XXXXX XXXXX"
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
            htmlFor="industry"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Industry *
          </label>
          <CustomSelect
            id="industry"
            value={form.industry}
            onChange={(v) => update("industry", v)}
            options={INDUSTRY_NAMES}
            placeholder="Select your industry"
            hasError={Boolean(fieldErrors.industry)}
          />
          {fieldErrors.industry && (
            <p className="mt-1 text-xs text-red-500">{fieldErrors.industry}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
          >
            Service Required *
          </label>
          <CustomSelect
            id="serviceRequired"
            value={form.serviceRequired}
            onChange={(v) => update("serviceRequired", v)}
            options={LEAD_SERVICE_OPTIONS}
            placeholder="Select service or system"
            hasError={Boolean(fieldErrors.serviceRequired)}
          />
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-red-500">
              {fieldErrors.serviceRequired}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="currentChallenge"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
        >
          Current Business Challenge *
        </label>
        <textarea
          id="currentChallenge"
          rows={4}
          required
          value={form.currentChallenge}
          onChange={(e) => update("currentChallenge", e.target.value)}
          placeholder="Describe the manual processes, spreadsheets, follow-ups, or visibility gaps you want to address..."
          className={inputClass("currentChallenge")}
        />
        {fieldErrors.currentChallenge && (
          <p className="mt-1 text-xs text-red-500">
            {fieldErrors.currentChallenge}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="additionalRequirements"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--sd-text)]"
        >
          Additional Requirements (Optional)
        </label>
        <textarea
          id="additionalRequirements"
          rows={3}
          value={form.additionalRequirements}
          onChange={(e) => update("additionalRequirements", e.target.value)}
          placeholder="Existing tools, team context, timeline expectations, or integrations..."
          className={inputClass("additionalRequirements")}
        />
      </div>

      <div className="mt-5">
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 py-1 text-xs leading-relaxed text-[var(--sd-muted)]">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="h-4 w-4 shrink-0 rounded border-line-strong accent-[var(--sd-accent)]"
          />
          <span>
            I agree to let StackDrove use the information submitted here solely
            to respond to this business inquiry, in accordance with the{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[var(--sd-accent)] underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1 text-xs text-red-500">{fieldErrors.consent}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="btn-sheen inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-brand-ink shadow-sm transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Saving Inquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Business Inquiry</span>
              </>
            )}
          </button>

          {isDirty && !submitting && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="focus-royal inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-4 py-3 text-xs font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear form</span>
            </button>
          )}
        </div>
        <p className="text-xs text-[var(--sd-muted)]">
          Status recorded as <strong>Inquiry Received</strong>.
        </p>
      </div>

      <ConfirmModal
        open={confirmClear}
        title="Clear inquiry draft?"
        description="This will remove all details you entered in the Business Inquiry Form. This action cannot be undone."
        confirmLabel="Clear form"
        cancelLabel="Keep editing"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          setForm(INITIAL_STATE);
          setFieldErrors({});
          setServerError(null);
          setConfirmClear(false);
        }}
      />
    </form>
  );
}
