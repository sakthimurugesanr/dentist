"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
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
  const { ref: messageRef, ...messageField } = register("message");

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
            {(
              [
                ["name", "Full name", "text"],
                ["email", "Email address", "email"],
                ["phone", "Mobile number", "tel"],
                ["subject", "Subject", "text"],
              ] as const
            ).map(([name, label, type]) => {
              const { ref, ...registration } = register(name);
              return (
                <TextField
                  id={`contact-${name}`}
                  key={name}
                  type={type}
                  label={label}
                  error={Boolean(errors[name])}
                  helperText={errors[name]?.message}
                  inputRef={ref}
                  {...registration}
                />
              );
            })}
            <div className="full">
              <TextField
                id="contact-message"
                label="Your message"
                multiline
                minRows={5}
                placeholder="Please do not include sensitive medical information."
                slotProps={{ htmlInput: { maxLength: 2000 } }}
                error={Boolean(errors.message)}
                helperText={errors.message?.message}
                inputRef={messageRef}
                {...messageField}
              />
            </div>
          </div>
          <FormControlLabel
            className="clinic-consent-field"
            control={
              <Checkbox
                slotProps={{
                  input: {
                    ...register("consent"),
                    "aria-describedby": errors.consent
                      ? "contact-consent-error"
                      : undefined,
                  },
                }}
              />
            }
            label="I agree to the use of my details to respond."
          />
          <Link className="text-link" href="/privacy">
            Read the privacy notice
          </Link>
          {errors.consent && (
            <span
              id="contact-consent-error"
              role="alert"
              className="field-error"
            >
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
