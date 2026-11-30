"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validations";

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
