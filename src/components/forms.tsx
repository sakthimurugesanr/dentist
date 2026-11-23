"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { format, parseISO } from "date-fns";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import {
  appointmentSchema,
  contactSchema,
  todayIndia,
  maxBookingDate,
  type AppointmentInput,
  type ContactInput,
} from "@/lib/validations";
import { treatments, dentists, locations } from "@/data/content";
const times = [
  "Morning (9am–12pm)",
  "Afternoon (12pm–4pm)",
  "Evening (4pm–7pm)",
];
export function AppointmentForm() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      dentist: "no-preference",
      time: "",
      requestId: "",
      website: "",
      consent: false,
    },
  });
  const values = useWatch({ control });
  async function next() {
    if (
      await trigger(
        step === 1
          ? ["branch", "treatment", "dentist", "date", "time"]
          : ["name", "phone", "email", "consent"],
      )
    ) {
      setValue("requestId", values.requestId || crypto.randomUUID());
      setStep(step + 1);
      setStatus("");
    }
  }
  async function submit(data: AppointmentInput) {
    setStatus("");
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setSuccess(true);
      setStatus(`${result.message} Reference: ${result.reference}`);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to submit. Please try again.",
      );
    }
  }
  const field = (
    name: keyof AppointmentInput,
    label: string,
    type = "text",
  ) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        autoComplete={
          name === "name"
            ? "name"
            : name === "phone"
              ? "tel"
              : name === "email"
                ? "email"
                : undefined
        }
        {...register(name)}
      />
      {errors[name] && (
        <span className="field-error" role="alert">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
  return (
    <div className="form-card">
      <div className="steps">
        {["Your preferences", "Your details", "Review & send"].map((l, i) => (
          <span
            key={l}
            className={`step ${step === i + 1 ? "current" : ""}`}
            aria-current={step === i + 1 ? "step" : undefined}
          >
            <span>{i + 1}</span>
            {l}
          </span>
        ))}
      </div>
      {success ? (
        <div role="status">
          <h2>Thank you for reaching out.</h2>
          <p>{status}</p>
          <Link className="text-link" href="/">
            Back to home ↗
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(submit)}>
          <input
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            {...register("website")}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <>
                  <h3>Make time for your smile.</h3>
                  <p className="demo-label">
                    Choose preferences, not reserved slots. Sample branches and
                    roles await verification.
                  </p>
                  <div className="form-grid">
                    {[
                      [
                        "branch",
                        "Preferred branch",
                        locations.map((x) => [x.slug, x.name]),
                      ],
                      [
                        "treatment",
                        "Treatment",
                        treatments.map((x) => [x.slug, x.title]),
                      ],
                      [
                        "dentist",
                        "Preferred professional",
                        [
                          ["no-preference", "No preference"],
                          ...dentists.map((x) => [x.slug, x.name]),
                        ],
                      ],
                    ].map(([key, label, options]) => (
                      <div className="field" key={String(key)}>
                        <label htmlFor={String(key)}>{String(label)}</label>
                        <select id={String(key)} {...register(key as "branch")}>
                          <option value="">Select an option</option>
                          {(options as string[][]).map(([value, name]) => (
                            <option key={value} value={value}>
                              {name}
                            </option>
                          ))}
                        </select>
                        {errors[key as "branch"] && (
                          <span className="field-error">
                            {errors[key as "branch"]?.message}
                          </span>
                        )}
                      </div>
                    ))}
                    <div className="field">
                      <label htmlFor="date">Preferred date</label>
                      <input
                        id="date"
                        type="date"
                        min={todayIndia()}
                        max={maxBookingDate()}
                        {...register("date")}
                      />
                      {errors.date && (
                        <span className="field-error">
                          {errors.date.message}
                        </span>
                      )}
                    </div>
                    <div className="field full">
                      <label>Preferred time of day</label>
                      <div
                        className="slot-grid"
                        role="group"
                        aria-label="Time preference"
                      >
                        {times.map((t) => (
                          <button
                            type="button"
                            key={t}
                            aria-pressed={values.time === t}
                            className={values.time === t ? "selected" : ""}
                            onClick={() =>
                              setValue("time", t, { shouldValidate: true })
                            }
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      {errors.time && (
                        <span className="field-error">
                          {errors.time.message}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <h3>A few details to stay in touch.</h3>
                  <div className="form-grid">
                    {field("name", "Full name")}
                    {field("phone", "Mobile number", "tel")}
                    {field("email", "Email address", "email")}
                    <div className="field full">
                      <label htmlFor="message">
                        Anything you’d like us to know? (optional)
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        maxLength={1000}
                        placeholder="Please avoid sharing medical history or sensitive details."
                        {...register("message")}
                      />
                    </div>
                  </div>
                  <label className="consent">
                    <input type="checkbox" {...register("consent")} />
                    <span>
                      I agree that my details may be used to respond to this
                      enquiry, as described in the{" "}
                      <Link href="/privacy">privacy notice</Link>.
                    </span>
                  </label>
                  {errors.consent && (
                    <span className="field-error" role="alert">
                      {errors.consent.message}
                    </span>
                  )}
                </>
              )}
              {step === 3 && (
                <>
                  <h3>One last look.</h3>
                  <ul className="summary-list">
                    {[
                      ["Name", values.name],
                      ["Email", values.email],
                      ["Mobile", values.phone],
                      [
                        "Branch",
                        locations.find((l) => l.slug === values.branch)?.name,
                      ],
                      [
                        "Care",
                        treatments.find((t) => t.slug === values.treatment)
                          ?.title,
                      ],
                      [
                        "Professional",
                        dentists.find((d) => d.slug === values.dentist)?.name ||
                          "No preference",
                      ],
                      [
                        "Preferred date",
                        values.date
                          ? format(parseISO(values.date), "EEEE, d MMMM yyyy")
                          : "",
                      ],
                      ["Time preference", values.time],
                    ].map(([k, v]) => (
                      <li key={k}>
                        <span>{k}</span>
                        <strong>{v}</strong>
                      </li>
                    ))}
                  </ul>
                  <p className="notice">
                    This sends an appointment enquiry. Your preferred date and
                    time are not reserved. The clinic must contact you to
                    confirm a visit.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="form-buttons">
            {step > 1 ? (
              <button
                className="button secondary"
                type="button"
                disabled={isSubmitting}
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <span />
            )}
            {step < 3 ? (
              <button
                key="continue"
                className="button"
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  void next();
                }}
              >
                Continue
                <ArrowUpRight size={16} />
              </button>
            ) : (
              <button
                key="send"
                className="button"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Sending…" : "Send enquiry"}
                <ArrowUpRight size={16} />
              </button>
            )}
          </div>
          {status && (
            <div className="form-message error" role="alert">
              {status}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
export function ContactForm() {
  const requestId = useRef("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { requestId: "", website: "", consent: false },
  });
  async function submit(data: ContactInput) {
    setStatus("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await r.json();
      if (!r.ok) throw new Error(result.error);
      setSuccess(true);
      setStatus(result.message);
    } catch (e) {
      setStatus(
        e instanceof Error ? e.message : "Unable to send. Please try again.",
      );
    }
  }
  return (
    <div className="form-card">
      <h3>Let’s start a conversation.</h3>
      {success ? (
        <p role="status">{status}</p>
      ) : (
        <form
          onSubmit={(e) => {
            requestId.current ||= crypto.randomUUID();
            setValue("requestId", requestId.current);
            handleSubmit(submit)(e);
          }}
        >
          <input
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            {...register("website")}
          />
          <div className="form-grid">
            {[
              ["name", "Full name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Mobile number", "tel"],
              ["subject", "Subject", "text"],
            ].map(([name, label, type]) => (
              <div className="field" key={name}>
                <label htmlFor={`contact-${name}`}>{label}</label>
                <input
                  id={`contact-${name}`}
                  type={type}
                  {...register(name as "name")}
                />
                {errors[name as "name"] && (
                  <span role="alert" className="field-error">
                    {errors[name as "name"]?.message}
                  </span>
                )}
              </div>
            ))}
            <div className="field full">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={2000}
                placeholder="Please do not include sensitive medical information."
                {...register("message")}
              />
              {errors.message && (
                <span role="alert" className="field-error">
                  {errors.message.message}
                </span>
              )}
            </div>
          </div>
          <label className="consent">
            <input type="checkbox" {...register("consent")} />
            <span>
              I agree to the use of my details to respond, as described in the{" "}
              <Link href="/privacy">privacy notice</Link>.
            </span>
          </label>
          {errors.consent && (
            <span role="alert" className="field-error">
              {errors.consent.message}
            </span>
          )}
          <div className="form-buttons">
            <button className="button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
              <ArrowUpRight size={16} />
            </button>
          </div>
          {status && (
            <div className="form-message error" role="alert">
              {status}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
