"use client";
import { useState } from "react";
import type { EnquiryFormData } from "@/type/section";

const field = "mt-1.5 w-full rounded-xl border border-ink/15 bg-shell px-4 py-3 text-base outline-none transition focus:border-clay focus:ring-4 focus:ring-clay/15";

export default function EnquiryFormSection({ data, withTopic = false }: { data: EnquiryFormData; withTopic?: boolean }) {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="animate-rise rounded-3xl bg-white p-10 text-center shadow-xl">
        <p className="text-5xl">🌱</p>
        <h3 className="mt-4 font-display text-2xl font-semibold">{data.successTitle}</h3>
        <p className="mt-2 text-ink/70">{data.successMessage}</p>
        <button onClick={() => setSent(false)} className="mt-6 font-bold text-clay">{data.resetText}</button>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl shadow-ink/10 sm:grid-cols-2 sm:p-8">
      <label className="text-sm font-bold">{data.nameLabel}<input required name="name" autoComplete="name" className={field} /></label>
      <label className="text-sm font-bold">{data.phoneLabel}<input required name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="text-sm font-bold sm:col-span-2">{data.emailLabel}<input required name="email" type="email" autoComplete="email" className={field} /></label>
      {withTopic && (
        <label className="text-sm font-bold sm:col-span-2">{data.topicLabel}
          <select name="topic" className={field}>
            {data.topicOptions.map((x) => <option key={x.value}>{x.label}</option>)}
          </select>
        </label>
      )}
      <label className="text-sm font-bold sm:col-span-2">{data.messageLabel}<textarea required name="message" rows={4} className={field} /></label>
      <button className="rounded-full bg-clay px-7 py-3.5 font-bold text-white transition hover:bg-ink sm:col-span-2">{data.submitButtonText}</button>
    </form>
  );
}
