"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { serviceOptions, CONSULT_SUCCESS } from "@/lib/site";

const inputClass =
  "w-full border border-navy/20 bg-white px-4 py-3 text-navy outline-none focus:border-gold transition-colors";
const labelClass = "block text-sm font-medium text-navy mb-1.5";

export default function ConsultationForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [status, setStatus] = useState("idle"); // idle | success | error

  const onSubmit = async (data) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch (e) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-beige/60 p-8 text-center">
        <p className="font-serif text-2xl text-navy">{CONSULT_SUCCESS}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot (anti-spam) — hidden from users */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("company")}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">Name *</label>
          <input id="name" className={inputClass} {...register("name", { required: true })} />
          {errors.name && <p className="mt-1 text-sm text-red-600">Please enter your name.</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Phone *</label>
          <input id="phone" type="tel" className={inputClass} {...register("phone", { required: true })} />
          {errors.phone && <p className="mt-1 text-sm text-red-600">Please enter your phone number.</p>}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            className={inputClass}
            {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">Please enter a valid email.</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="service">Service Needed *</label>
          <select id="service" className={inputClass} defaultValue="" {...register("service", { required: true })}>
            <option value="" disabled>Select an option…</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-sm text-red-600">Please choose a service.</p>}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="location">City / Property Location *</label>
        <input id="location" className={inputClass} placeholder="e.g. Bellevue, WA" {...register("location", { required: true })} />
        {errors.location && <p className="mt-1 text-sm text-red-600">Please enter a city or location.</p>}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="budget">Budget Range <span className="text-navy/40">(optional)</span></label>
          <input id="budget" className={inputClass} {...register("budget")} />
        </div>
        <div>
          <label className={labelClass} htmlFor="timeline">Timeline <span className="text-navy/40">(optional)</span></label>
          <input id="timeline" className={inputClass} {...register("timeline")} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">Message <span className="text-navy/40">(optional)</span></label>
        <textarea id="message" rows={5} className={inputClass} {...register("message")} />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong sending your request. Please try again, or email {""}
          <a className="underline" href="mailto:jthomeswa@gmail.com">jthomeswa@gmail.com</a>.
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-solid w-full md:w-auto disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Schedule Free Consultation"}
      </button>
    </form>
  );
}
