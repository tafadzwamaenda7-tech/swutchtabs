import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const STORAGE_KEY = "st-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      // If storage is unavailable, show the notice so users still see it.
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ value: "accepted", at: new Date().toISOString() }),
      );
    } catch {
      // Ignore storage errors; still hide for this view.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[200] p-4 sm:p-6"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-black/[0.08] bg-white/96 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-md sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="max-w-2xl">
          <p className="font-display text-[1.1rem] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
            Cookies!
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">
            We use cookies to improve your experience and deliver personalized content. By using this
            website, you agree to our{" "}
            <Link
              to="/privacy"
              hash="cookies"
              className="font-medium text-[#0071E3] underline decoration-[#0071E3]/30 underline-offset-2 transition-colors hover:text-[#005BB5]"
            >
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={accept}
            className="inline-flex items-center justify-center rounded-full bg-[#1D1D1F] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#3A3A3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
          >
            OK, I agree
          </button>
        </div>
      </div>
    </div>
  );
}
