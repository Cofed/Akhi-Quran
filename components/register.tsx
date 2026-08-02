"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { CheckCircle2 } from "lucide-react";

type FormState = {
  firstName: string;
  lastName: string;
  age: string;
  parent: string;
  email: string;
  phone: string;
  experience: "Beginner" | "Intermediate" | "Advanced" | "";
  goals: string;
  preferredTime: string;
  agree: boolean;
};

const initial: FormState = {
  firstName: "",
  lastName: "",
  age: "",
  parent: "",
  email: "",
  phone: "",
  experience: "",
  goals: "",
  preferredTime: "",
  agree: false,
};

export function Register() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const update = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim()) errs.lastName = "Required";
    if (!form.age.trim() || Number.isNaN(Number(form.age))) errs.age = "Enter your age";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Valid email required";
    if (!form.phone.trim()) errs.phone = "Phone required";
    if (!form.experience) errs.experience = "Choose one";
    if (!form.goals.trim()) errs.goals = "Share your goals";
    if (!form.preferredTime.trim()) errs.preferredTime = "Required";
    if (!form.agree) errs.agree = "Please agree to continue";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Simulated submission. In production, route to API route / form service.
    setSubmitted(true);
  };

  return (
    <section id="register" className="section relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(700px 400px at 50% 20%, rgba(16,185,129,0.12), transparent 70%)",
        }}
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Register"
          title={<>Begin your <span className="text-emerald-300">journey</span>.</>}
          subtitle="Fill out the form below to start your free one-week trial. We'll reach out with class details and your Zoom link."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="glow-border glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
            {!submitted ? (
              <form onSubmit={submit} className="relative grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="First Name" error={errors.firstName}>
                    <input
                      className="input"
                      placeholder="e.g., Yusuf"
                      value={form.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                    />
                  </Field>
                  <Field label="Last Name" error={errors.lastName}>
                    <input
                      className="input"
                      placeholder="e.g., Khan"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Age" error={errors.age}>
                    <input
                      className="input"
                      type="number"
                      min={4}
                      max={110}
                      placeholder="e.g., 16"
                      value={form.age}
                      onChange={(e) => update("age", e.target.value)}
                    />
                  </Field>
                  <Field label="Parent / Guardian Name (optional)">
                    <input
                      className="input"
                      placeholder="Required for minors"
                      value={form.parent}
                      onChange={(e) => update("parent", e.target.value)}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email" error={errors.email}>
                    <input
                      className="input"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </Field>
                  <Field label="Phone Number" error={errors.phone}>
                    <input
                      className="input"
                      type="tel"
                      placeholder="(555) 555-5555"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                    />
                  </Field>
                </div>

                <Field label="Experience Level" error={errors.experience}>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                      <button
                        type="button"
                        key={lvl}
                        onClick={() => update("experience", lvl)}
                        className={`rounded-xl border px-3 py-3 text-sm transition ${
                          form.experience === lvl
                            ? "border-emerald-300/50 bg-emerald-500/10 text-emerald-200 shadow-glow"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Preferred Class Time" error={errors.preferredTime}>
                    <input
                      className="input"
                      placeholder="e.g., Weekday afternoons"
                      value={form.preferredTime}
                      onChange={(e) => update("preferredTime", e.target.value)}
                    />
                  </Field>
                  <Field label="Goals" error={errors.goals}>
                    <textarea
                      className="input min-h-[52px]"
                      rows={2}
                      placeholder="e.g., Memorize Juz Amma, improve Tajweed…"
                      value={form.goals}
                      onChange={(e) => update("goals", e.target.value)}
                    />
                  </Field>
                </div>

                <label className="flex items-start gap-3 text-sm text-white/75">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-emerald-500"
                    checked={form.agree}
                    onChange={(e) => update("agree", e.target.checked)}
                  />
                  <span>
                    I agree to join respectfully, come prepared to class, and understand that classes
                    are live over Zoom.{" "}
                    {errors.agree && (
                      <span className="ml-1 text-red-400">(required)</span>
                    )}
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn btn-primary shine mt-2 w-full text-base"
                  onClick={(e) => ripple(e as any)}
                >
                  Register
                </button>
                <p className="muted text-center text-xs">
                  Your information is only used to contact you about classes and is never shared.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-8 text-center"
              >
                <div className="grid h-16 w-16 place-items-center rounded-full border border-emerald-300/40 bg-emerald-500/10 text-emerald-300 shadow-glow">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="heading mt-6 text-3xl font-semibold">Registration received</h3>
                <p className="muted mt-3 max-w-md text-sm">
                  Jazāk Allāhu Khayran, {form.firstName}. We've received your registration and will be
                  in touch shortly with your free week trial details and class information.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initial);
                  }}
                  className="btn btn-ghost mt-6"
                >
                  Submit another registration
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

function ripple(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const r = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  r.style.width = r.style.height = size + "px";
  r.style.left = e.clientX - rect.left - size / 2 + "px";
  r.style.top = e.clientY - rect.top - size / 2 + "px";
  r.className = "ripple";
  btn.appendChild(r);
  setTimeout(() => r.remove(), 650);
}
