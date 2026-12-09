"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();

    const text = [
      siteConfig.whatsappMessage,
      "",
      name ? `Name: ${name}` : "",
      interest ? `Interest: ${interest}` : "",
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  }

  return (
    <form
      className="rounded-sm border border-sand/70 bg-warm-white p-8 shadow-sm md:p-10"
      onSubmit={handleSubmit}
    >
      <h3 className="font-display text-2xl text-espresso">Send an inquiry</h3>
      <p className="mt-2 text-sm text-walnut/80">
        Complete the form — we&apos;ll open WhatsApp with your details for our
        concierge team.
      </p>
      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-walnut">
            Your name
          </span>
          <input
            type="text"
            name="name"
            required
            className="mt-1.5 w-full rounded-md border border-sand bg-cream px-4 py-3 text-sm text-espresso outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            placeholder="e.g. Ahmed Khan"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-walnut">
            Interest
          </span>
          <select
            name="interest"
            className="mt-1.5 w-full rounded-md border border-sand bg-cream px-4 py-3 text-sm text-espresso outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            defaultValue="Living room"
          >
            <option>Living room</option>
            <option>Bedroom suite</option>
            <option>Dining collection</option>
            <option>Office furniture</option>
            <option>Hospitality / commercial</option>
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-medium uppercase tracking-wider text-walnut">
            Message
          </span>
          <textarea
            name="message"
            rows={4}
            className="mt-1.5 w-full resize-none rounded-md border border-sand bg-cream px-4 py-3 text-sm text-espresso outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            placeholder="Tell us about your space, timeline, or pieces you loved on the website..."
            defaultValue="I would like to schedule a consultation at the expo showroom."
          />
        </label>
      </div>
      <p className="mt-4 text-xs text-walnut/70">
        By submitting, you agree to be contacted via WhatsApp.
      </p>
      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-espresso py-3.5 text-sm font-semibold text-cream transition hover:bg-walnut disabled:opacity-60"
      >
        Continue to WhatsApp
      </button>
    </form>
  );
}