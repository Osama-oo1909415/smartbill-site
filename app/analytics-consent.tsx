"use client";

import Script from "next/script";
import Link from "./internal-link";
import { useEffect, useId, useRef, useState } from "react";
import { ANALYTICS_CONSENT_KEY, OPEN_ANALYTICS_PREFERENCES_EVENT } from "./analytics";
import { useSitePreferences } from "./site-preferences";

const GOOGLE_ANALYTICS_ID = "G-BQFVFK5N91";

export function openAnalyticsPreferences() {
  window.dispatchEvent(new Event(OPEN_ANALYTICS_PREFERENCES_EVENT));
}

export function AnalyticsConsent() {
  const { lang } = useSitePreferences();
  const [consent, setConsent] = useState<"unknown" | "granted" | "denied">("unknown");
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const dialogOpen = hydrated && (consent === "unknown" || open);

  useEffect(() => {
    const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    const listener = () => {
      const active = document.activeElement;
      returnFocusRef.current = active instanceof HTMLElement ? active : null;
      setOpen(true);
    };
    window.addEventListener(OPEN_ANALYTICS_PREFERENCES_EVENT, listener);
    // Global Privacy Control: a browser that already says "do not track or
    // sell" gets no analytics and no banner asking again. An explicit choice
    // the visitor made here still wins.
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    const syncId = window.setTimeout(() => {
      if (saved === "granted" || saved === "denied") setConsent(saved);
      else if (gpc) setConsent("denied");
      setHydrated(true);
    }, 0);
    return () => {
      window.clearTimeout(syncId);
      window.removeEventListener(OPEN_ANALYTICS_PREFERENCES_EVENT, listener);
    };
  }, []);

  useEffect(() => {
    if (!dialogOpen) {
      const returnTarget = returnFocusRef.current;
      returnFocusRef.current = null;
      if (returnTarget?.isConnected) returnTarget.focus();
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableSelector = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "[tabindex]:not([tabindex=\"-1\"])",
    ].join(",");
    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
    const firstFocusable = getFocusable()[0];
    (firstFocusable ?? dialog).focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (consent !== "unknown") setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
      const outsideDialog = currentIndex === -1;
      if (event.shiftKey && (outsideDialog || currentIndex === 0)) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && (outsideDialog || currentIndex === focusable.length - 1)) {
        event.preventDefault();
        focusable[0].focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [consent, dialogOpen]);

  function choose(next: "granted" | "denied") {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, next);
    setConsent(next);
    setOpen(false);
  }

  // Two short lines on a phone (audit T11): the full detail lives in the privacy policy.
  const copy = lang === "ar"
    ? { title: "السماح بتحليلات الموقع؟", body: "يعدّ Google Analytics الزيارات فقط إذا سمحت. بلا بريد ولا بيانات مالية.", details: "التفاصيل", allow: "السماح", deny: "لا، شكراً" }
    : { title: "Allow site analytics?", body: "Google Analytics counts visits only if you allow it. No email or money data.", details: "Details", allow: "Allow", deny: "No thanks" };

  return <>
    {consent === "granted" ? <>
      <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${GOOGLE_ANALYTICS_ID}');`}</Script>
    </> : null}
    {dialogOpen ? <aside ref={dialogRef} className="analytics-consent" role="dialog" aria-modal="true" aria-labelledby={dialogTitleId} tabIndex={-1}>
      <p><strong id={dialogTitleId}>{copy.title}</strong> {copy.body} <Link href="/privacy-policy">{copy.details}</Link></p>
      <div className="analytics-consent-actions"><button type="button" className="button secondary-button" onClick={() => choose("denied")}>{copy.deny}</button><button type="button" className="button primary-button" onClick={() => choose("granted")}>{copy.allow}</button></div>
    </aside> : null}
  </>;
}
