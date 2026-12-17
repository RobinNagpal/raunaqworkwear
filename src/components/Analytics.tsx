"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

// Google Analytics 4, loaded after the page is interactive so it does not slow the page down.
// Besides page views it records the actions that matter to the business, as GA4 events:
//   generate_lead   the quote form was sent (by email or WhatsApp)
//   contact_click   a phone, WhatsApp or email link was clicked (method: phone | whatsapp | email)
// Mark generate_lead and contact_click as "key events" in Analytics to count them as enquiries.
export function Analytics() {
  const id = site.googleAnalyticsId;

  useEffect(() => {
    if (!id) return;
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : href.includes("wa.me/") || href.includes("api.whatsapp.com")
          ? "whatsapp"
          : href.startsWith("mailto:")
            ? "email"
            : null;
      if (method) track("contact_click", { method, page: location.pathname });
      else if (href.includes("amazon.in/")) track("amazon_click", { page: location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [id]);

  if (!id) return null;
  // A "GTM-" Google tag carries its own Analytics settings (page views included), so it only
  // needs loading. A plain "G-" ID is set up here with gtag('config').
  const isContainer = id.startsWith("GTM-");
  const src = isContainer
    ? `https://www.googletagmanager.com/gtm.js?id=${id}`
    : `https://www.googletagmanager.com/gtag/js?id=${id}`;
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${isContainer ? "" : `gtag('config','${id}');`}`}
      </Script>
      <Script src={src} strategy="afterInteractive" />
    </>
  );
}
