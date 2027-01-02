"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

// Google Analytics 4, loaded after the page is interactive so it does not slow the page down.
// Besides page views it records the actions that matter to the business, as GA4 events:
//   generate_lead   the quote form was sent (by email or WhatsApp)
//   contact_click   a phone, WhatsApp or email link was clicked (method: phone | whatsapp | email)
//                   and, with it, the Google Ads conversion ads_conversion_Contact_Us_1
// Mark generate_lead and contact_click as "key events" in Analytics to count them as enquiries.
export function Analytics() {
  const ids = site.googleTagIds;
  const on = ids.length > 0;

  useEffect(() => {
    if (!on) return;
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
      if (method) {
        track("contact_click", { method, page: location.pathname });
        // Google Ads conversion "Contact Us" (set up in the Google Ads account, sent via G-NCTEGHDMKE).
        track("ads_conversion_Contact_Us_1", { method });
      }
      else if (href.includes("amazon.in/")) track("amazon_click", { page: location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [on]);

  if (!on) return null;
  // A "GTM-" Google tag carries its own Analytics settings (page views included), so it only
  // needs loading. Plain "G-" IDs are set up here with gtag('config'), and share one gtag.js.
  const containers = ids.filter((id) => id.startsWith("GTM-"));
  const measurementIds = ids.filter((id) => !id.startsWith("GTM-"));
  const configs = measurementIds.map((id) => `gtag('config','${id}');`).join("");
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${configs}`}
      </Script>
      {/* gtag.js first: it must read the config commands before the GTM container loads. */}
      {measurementIds.length > 0 && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementIds[0]}`} strategy="afterInteractive" />
      )}
      {containers.map((id) => (
        <Script key={id} src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
      ))}
    </>
  );
}
