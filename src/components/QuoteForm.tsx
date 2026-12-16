"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories } from "@/lib/catalog";
import { track } from "@/lib/analytics";
import { mailHref, site, telHref, whatsappHref } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

// The site has no server. The form emails the enquiry through Web3Forms, or writes it
// into a WhatsApp message that the visitor sends themselves.
export function QuoteForm() {
  const empty = { name: "", company: "", phone: "", email: "", product: categories[0]?.name ?? "", quantity: "", details: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const message = [
    `Hello ${site.name}, I would like a quote.`,
    `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    `Product: ${form.product}`,
    `Quantity: ${form.quantity}`,
    form.details && `Details: ${form.details}`,
  ]
    .filter(Boolean)
    .join("\n");

  const emailKey = site.quoteForm.web3formsKey;
  const wa = whatsappHref(message);

  async function sendEmail(botcheck: boolean) {
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: emailKey,
          subject: site.quoteForm.subject,
          from_name: form.name,
          botcheck,
          Name: form.name,
          Company: form.company,
          Phone: form.phone,
          Email: form.email,
          // Lets "Reply" in the sales inbox go straight to the buyer.
          ...(form.email ? { replyto: form.email } : {}),
          Product: form.product,
          Quantity: form.quantity,
          Details: form.details,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      setStatus("sent");
      track("generate_lead", { method: "email", product: form.product });
      setForm(empty);
    } catch {
      setStatus("error");
    }
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    if (via === "email" && emailKey) {
      const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;
      void sendEmail(botcheck);
    } else {
      track("generate_lead", { method: wa ? "whatsapp" : "other", product: form.product });
      window.location.href = wa || mailHref(`Quote request: ${form.product}`, message) || telHref();
    }
  }

  const input = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-safety-500 focus:outline-none focus:ring-2 focus:ring-safety-100";

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-semibold text-navy-900">
        Your name
        <input required value={form.name} onChange={set("name")} className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Company
        <input value={form.company} onChange={set("company")} className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Phone
        <input required type="tel" value={form.phone} onChange={set("phone")} className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Email <span className="font-normal text-slate-500">(optional)</span>
        <input type="email" value={form.email} onChange={set("email")} className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Quantity
        <input required value={form.quantity} onChange={set("quantity")} placeholder="e.g. 200 pieces" className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Product
        <select value={form.product} onChange={set("product")} className={input}>
          {categories.map((c) => (
            <option key={c.slug}>{c.name}</option>
          ))}
          <option>Other / custom</option>
        </select>
      </label>
      <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
        Sizes, colours, logo or other details
        <textarea rows={4} value={form.details} onChange={set("details")} className={input} />
      </label>
      {/* Spam trap: hidden from people, ticked by some bots. Web3Forms drops those submissions. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        {emailKey && (
          <button
            type="submit"
            value="email"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-safety-500 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-safety-600 disabled:cursor-wait disabled:opacity-70"
          >
            <MailIcon /> {status === "sending" ? "Sending…" : "Send by email"}
          </button>
        )}
        {wa ? (
          <button
            type="submit"
            value="whatsapp"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-bold text-white shadow-sm transition hover:brightness-95"
          >
            <WhatsAppIcon /> Send on WhatsApp
          </button>
        ) : (
          !emailKey && (
            <button type="submit" value="other" className="rounded-lg bg-safety-500 px-6 py-3 font-bold text-white shadow-sm hover:bg-safety-600">
              {site.email ? "Send by email" : "Call us with these details"}
            </button>
          )
        )}
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {status === "sent" && (
          <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
            Thank you! Your enquiry has been sent. We will get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            Sorry, your enquiry could not be sent. Please try again, send it on WhatsApp, or call us on{" "}
            <a href={telHref()} className="underline">{site.phones[0]}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
