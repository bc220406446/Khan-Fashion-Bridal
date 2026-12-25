"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, WhatsAppIcon } from "@/components/icons/LuxuryIcons";
import { Button, LinkButton } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/config/brand";
import { COLLECTIONS } from "@/data/catalog";

export function AppointmentForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [collection, setCollection] = useState("Bridal Collection");
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const generatedMessage = `Hello Khan Fashion Bridal, I would like to book a consultation.\n\nName: ${
    name || "Not specified"
  }\nPhone / WhatsApp: ${phone || "Not specified"}\nCollection Interest: ${collection}\nTentative Event Date: ${
    eventDate || "Flexible"
  }\nNotes: ${notes || "Looking forward to discussing bespoke options."}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-velvet p-8 sm:p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-normal text-ivory">
          Consultation Request Prepared
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal">
          Thank you, {name || "valued guest"}. Send your prepared inquiry
          directly to our bridal team on WhatsApp for immediate scheduling
          confirmation.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <LinkButton
            href={buildWhatsAppUrl(generatedMessage)}
            external
            variant="gold"
            size="lg"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Send on WhatsApp Now</span>
          </LinkButton>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setSubmitted(false)}
          >
            Edit Details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-border-hairline bg-velvet p-7 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bride-name"
            className="block text-[11px] uppercase tracking-[0.2em] text-gold-light"
          >
            Full Name *
          </label>
          <input
            id="bride-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full border border-border-hairline bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-muted-taupe/60 focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="bride-phone"
            className="block text-[11px] uppercase tracking-[0.2em] text-gold-light"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="bride-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 3XX XXXXXXX"
            className="mt-2 w-full border border-border-hairline bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-muted-taupe/60 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="collection-interest"
            className="block text-[11px] uppercase tracking-[0.2em] text-gold-light"
          >
            Collection of Interest
          </label>
          <select
            id="collection-interest"
            value={collection}
            onChange={(e) => setCollection(e.target.value)}
            className="mt-2 w-full border border-border-hairline bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          >
            {COLLECTIONS.map((col) => (
              <option key={col.slug} value={col.title}>
                {col.title}
              </option>
            ))}
            <option value="Multiple / Full Trousseau">
              Multiple / Full Trousseau
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="event-date"
            className="block text-[11px] uppercase tracking-[0.2em] text-gold-light"
          >
            Tentative Event Date
          </label>
          <input
            id="event-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="mt-2 w-full border border-border-hairline bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="consultation-notes"
          className="block text-[11px] uppercase tracking-[0.2em] text-gold-light"
        >
          Style &amp; Customization Notes
        </label>
        <textarea
          id="consultation-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share preferred colors, silhouette, or specific pieces you would like to view..."
          className="mt-2 w-full border border-border-hairline bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-muted-taupe/60 focus:border-gold focus:outline-none"
        />
      </div>

      <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
        Prepare Consultation Inquiry
      </Button>
    </form>
  );
}
