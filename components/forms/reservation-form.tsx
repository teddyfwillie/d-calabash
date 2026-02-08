"use client";

import { FormEvent, useMemo, useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { contactInfo } from "@/lib/content/site-data";
import { ReservationType } from "@/lib/types/content";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  reservationType: ReservationType;
  date: string;
  time: string;
  guests: string;
  notes: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  reservationType: "Hotel Room",
  date: "",
  time: "",
  guests: "1",
  notes: "",
};

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.fullName || !form.phone || !form.email || !form.date) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(form.guests) < 1) {
      setError("Guests must be at least 1.");
      return;
    }

    if (form.date < today) {
      setError("Reservation date cannot be in the past.");
      return;
    }

    const body = [
      "D'Calabash Reservation Request",
      "",
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Reservation Type: ${form.reservationType}`,
      `Date: ${form.date}`,
      `Time: ${form.time || "N/A"}`,
      `Guests: ${form.guests}`,
      `Special Requests: ${form.notes || "None"}`,
    ].join("\n");

    const mailto = `mailto:${contactInfo.email}?subject=${encodeURIComponent("Reservation Request - D'Calabash Hotel")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSuccess("Your reservation request is ready in your email app. Please send it to complete your request.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field sm:col-span-2">
          <span>Full Name *</span>
          <input value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} required />
        </label>
        <label className="form-field">
          <span>Phone *</span>
          <input value={form.phone} onChange={(e) => updateField("phone", e.target.value)} required />
        </label>
        <label className="form-field">
          <span>Email *</span>
          <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} required />
        </label>
        <label className="form-field">
          <span>Reservation Type *</span>
          <select value={form.reservationType} onChange={(e) => updateField("reservationType", e.target.value as ReservationType)}>
            <option>Hotel Room</option>
            <option>Dining</option>
            <option>Event</option>
          </select>
        </label>
        <label className="form-field">
          <span>Guests *</span>
          <input type="number" min={1} value={form.guests} onChange={(e) => updateField("guests", e.target.value)} required />
        </label>
        <label className="form-field">
          <span>Date *</span>
          <input type="date" min={today} value={form.date} onChange={(e) => updateField("date", e.target.value)} required />
        </label>
        <label className="form-field">
          <span>Time</span>
          <input type="time" value={form.time} onChange={(e) => updateField("time", e.target.value)} />
        </label>
        <label className="form-field sm:col-span-2">
          <span>Special Requests</span>
          <textarea rows={4} value={form.notes} onChange={(e) => updateField("notes", e.target.value)} />
        </label>
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-300">{success}</p> : null}

      <button type="submit" className={buttonStyles({ size: "lg" })}>
        Submit Reservation Request
      </button>
    </form>
  );
}
