"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("stackdrove-open-cookie-banner"))}
      className="font-medium text-ink transition-colors hover:text-brand-text"
    >
      Cookies
    </button>
  );
}
