"use client";
import { useState } from "react";
import { services, products } from "@/lib/data";

const field = "mt-1.5 w-full rounded-xl border border-ink/15 bg-shell px-4 py-3 text-base outline-none transition focus:border-clay focus:ring-4 focus:ring-clay/15";

export default function EnquiryForm({ withTopic = false }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="animate-rise rounded-3xl bg-white p-10 text-center shadow-xl">
        <p className="text-5xl">🌱</p>
        <h3 className="mt-4 font-display text-2xl font-semibold">Thank you!</h3>
        <p className="mt-2 text-ink/70">This is a demo form, so nothing was sent. Connect it to your email or CRM before going live.</p>
        <button onClick={() => setSent(false)} className="mt-6 font-bold text-clay">Send another →</button>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl shadow-ink/10 sm:grid-cols-2 sm:p-8">
      <label className="text-sm font-bold">Name<input required name="name" autoComplete="name" className={field} /></label>
      <label className="text-sm font-bold">Phone<input required name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="text-sm font-bold sm:col-span-2">Email<input required name="email" type="email" autoComplete="email" className={field} /></label>
      {withTopic && (
        <label className="text-sm font-bold sm:col-span-2">Interested in
          <select name="topic" className={field}>
            {[...services, ...products].map((x) => <option key={x.slug}>{x.title}</option>)}
          </select>
        </label>
      )}
      <label className="text-sm font-bold sm:col-span-2">Message<textarea required name="message" rows={4} className={field} /></label>
      <button className="rounded-full bg-clay px-7 py-3.5 font-bold text-white transition hover:bg-ink sm:col-span-2">Send message →</button>
    </form>
  );
}
