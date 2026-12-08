"use client";

import { useState } from "react";
import { categories } from "@/lib/catalog";
import { mailHref, site, telHref, whatsappHref } from "@/lib/site";

// The site has no server, so the form does not post anywhere. It writes the
// enquiry into a WhatsApp or email message that the visitor sends themselves.
export function QuoteForm() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", product: categories[0]?.name ?? "", quantity: "", details: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const message = [
    `Hello ${site.name}, I would like a quote.`,
    `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    `Phone: ${form.phone}`,
    `Product: ${form.product}`,
    `Quantity: ${form.quantity}`,
    form.details && `Details: ${form.details}`,
  ]
    .filter(Boolean)
    .join("\n");

  const wa = whatsappHref(message);
  const mail = mailHref(`Quote request: ${form.product}`, message);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = wa || mail || telHref();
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
        Quantity
        <input required value={form.quantity} onChange={set("quantity")} placeholder="e.g. 200 pieces" className={input} />
      </label>
      <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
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
      <div className="sm:col-span-2">
        <button type="submit" className="rounded-lg bg-safety-500 px-6 py-3 font-bold text-white shadow-sm hover:bg-safety-600">
          {wa ? "Send on WhatsApp" : mail ? "Send by email" : "Call us with these details"}
        </button>
      </div>
    </form>
  );
}
