"use client";

import { MessageCircle } from "lucide-react";
import type { FormEvent } from "react";

const whatsappNumber = "918303030322";

export function ContactForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = [
      "Hello LUMA Café & Co.!",
      "",
      `Name: ${values.get("name")}`,
      `Contact: ${values.get("contact")}`,
      `Topic: ${values.get("topic")}`,
      "",
      "Message:",
      String(values.get("message") ?? ""),
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.4rem] border border-ink/10 bg-card p-5 shadow-[0_28px_72px_rgba(43,26,16,0.08)] sm:p-7" aria-label="Send LUMA a message">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold">Your name<input required name="name" autoComplete="name" placeholder="How should we call you?" className="form-field mt-2" /></label>
        <label className="block text-sm font-bold">Phone or email<input required name="contact" autoComplete="email" placeholder="So we can get back to you" className="form-field mt-2" /></label>
      </div>
      <label className="mt-5 block text-sm font-bold">I&apos;m reaching out about<select name="topic" className="form-field mt-2"><option>General enquiry</option><option>Celebration or group visit</option><option>Feedback</option><option>Collaboration</option></select></label>
      <label className="mt-5 block text-sm font-bold">Your message<textarea required name="message" rows={5} placeholder="Tell us a little more…" className="form-field mt-2 resize-y" /></label>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-xs text-xs leading-5 text-ink/48">Your details will open in a prefilled WhatsApp note to LUMA.</p><button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-ivory transition hover:-translate-y-0.5 hover:bg-walnut focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"><MessageCircle size={15} aria-hidden="true" />Continue on WhatsApp</button></div>
    </form>
  );
}
