"use client";

import Link from "next/link";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import FormHelperText from "@mui/material/FormHelperText";
import useMediaQuery from "@mui/material/useMediaQuery";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, isValid, parseISO } from "date-fns";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import {
  appointmentWindows,
  locations,
  site,
  treatments,
} from "@/data/content";
import {
  appointmentSchema,
  bookingEmailSchema,
  indianMobileSchema,
  maxBookingDate,
  preferencesSchema,
  todayIndia,
} from "@/lib/validations";

type Status = { kind: "error" | "success"; text: string };

export default function AppointmentDrawer({
  open,
  online,
  onClose,
}: {
  open: boolean;
  online: boolean;
  onClose: () => void;
}) {
  const mobileLayout = useMediaQuery("(max-width: 760px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const closeButton = useRef<HTMLButtonElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const activeRequest = useRef(false);
  const request = useRef<{ fingerprint: string; id: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>();
  const [preferredDate, setPreferredDate] = useState<Date | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const selectProps = { SelectDisplayProps: { "aria-required": true } };

  useEffect(() => {
    if (status?.kind === "success" && open) successHeading.current?.focus();
  }, [open, status]);

  function clearField(name: string) {
    setFieldErrors((current) =>
      current[name] ? { ...current, [name]: "" } : current,
    );
    setStatus((current) => (current?.kind === "error" ? undefined : current));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeRequest.current || status?.kind === "success") return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (name: string) => String(values.get(name) ?? "").trim();
    const mobile = indianMobileSchema.safeParse(value("phone"));
    const email = bookingEmailSchema.safeParse(value("email"));
    const contactErrors: Record<string, string> = {};
    if (!/.*\S.*\S.*/.test(value("name")))
      contactErrors.name = "Enter your full name.";
    if (!mobile.success) contactErrors.phone = mobile.error.issues[0].message;
    if (!email.success && (online || value("email")))
      contactErrors.email = "Enter a valid email address.";
    if (values.get("consent") !== "on")
      contactErrors.consent = "Confirm your consent to continue.";
    if (!mobile.success || Object.keys(contactErrors).length > 0) {
      setFieldErrors(contactErrors);
      setStatus({ kind: "error", text: "Check the highlighted fields." });
      form
        .querySelector<HTMLElement>(`#booking-${Object.keys(contactErrors)[0]}`)
        ?.focus();
      return;
    }

    const fields = {
      branch: locations[0].slug,
      dentist: "no-preference",
      name: value("name"),
      phone: mobile.data,
      email: value("email"),
      treatment: value("treatment"),
      date:
        preferredDate && isValid(preferredDate)
          ? format(preferredDate, "yyyy-MM-dd")
          : "",
      time: value("time"),
      message: value("message") || undefined,
      consent: values.get("consent") === "on",
    };

    const preferences = preferencesSchema.safeParse(fields);
    if (!preferences.success) {
      const errors = Object.fromEntries(
        preferences.error.issues.map((issue) => [issue.path[0], issue.message]),
      );
      setFieldErrors(errors);
      setStatus({
        kind: "error",
        text: "Check your treatment, date, and time preferences.",
      });
      const first = preferences.error.issues[0]?.path[0];
      if (first === "date") {
        form.querySelector<HTMLElement>(".booking-date-field button")?.focus();
      } else if (first) {
        form.querySelector<HTMLElement>(`#booking-${String(first)}`)?.focus();
      }
      return;
    }
    setFieldErrors({});

    if (!online) {
      const treatment = treatments.find(
        ({ slug }) => slug === fields.treatment,
      );
      const whatsapp = new URL(site.whatsapp);
      whatsapp.searchParams.set(
        "text",
        [
          "Hello RM Dental Care, I would like to request an appointment.",
          `Name: ${fields.name}`,
          `Mobile: ${fields.phone}`,
          ...(fields.email ? [`Email: ${fields.email}`] : []),
          `Treatment: ${treatment?.title ?? fields.treatment}`,
          `Preferred date: ${fields.date}`,
          `Preferred time: ${fields.time}`,
          ...(fields.message ? [`Message: ${fields.message}`] : []),
        ].join("\n"),
      );
      window.location.assign(whatsapp.href);
      return;
    }

    const fingerprint = JSON.stringify(fields);
    if (request.current?.fingerprint !== fingerprint) {
      request.current = { fingerprint, id: crypto.randomUUID() };
    }
    const payload = appointmentSchema.safeParse({
      ...fields,
      requestId: request.current.id,
    });
    if (!payload.success) {
      setStatus({ kind: "error", text: payload.error.issues[0].message });
      return;
    }

    activeRequest.current = true;
    setPending(true);
    setStatus(undefined);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload.data),
      });
      const result = await response.json();
      setStatus(
        response.ok
          ? {
              kind: "success",
              text: `The clinic will contact you to confirm your visit. Reference: ${result.reference}.`,
            }
          : {
              kind: "error",
              text:
                result.error ??
                "We could not send your request. Try again or contact the clinic.",
            },
      );
      if (response.ok) {
        form.reset();
        setPreferredDate(null);
      }
    } catch {
      setStatus({
        kind: "error",
        text: "We could not confirm delivery. Try again or contact the clinic.",
      });
    } finally {
      activeRequest.current = false;
      setPending(false);
    }
  }

  return (
    <Drawer
      anchor={mobileLayout ? "bottom" : "right"}
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      transitionDuration={reducedMotion ? 0 : undefined}
      slotProps={{
        paper: {
          className: "booking-drawer",
          role: "dialog",
          "aria-modal": true,
          "aria-labelledby": "booking-drawer-title",
        },
      }}
    >
      <div className="booking-drawer-panel">
        <div className="booking-drawer-header">
          <h2 id="booking-drawer-title">Request an appointment</h2>
          <button
            type="button"
            ref={closeButton}
            autoFocus
            className="icon-button"
            aria-label="Close appointment form"
            onClick={onClose}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {status?.kind === "success" ? (
          <div className="booking-success" role="status">
            <h3 ref={successHeading} tabIndex={-1}>
              Request sent
            </h3>
            <p>{status.text}</p>
            <button
              className="button secondary"
              type="button"
              onClick={() => {
                request.current = null;
                setStatus(undefined);
                closeButton.current?.focus();
              }}
            >
              Start another request
            </button>
          </div>
        ) : (
          <>
            <p className="booking-intro">
              Share your preferred date and time. The clinic will confirm your
              visit directly.
            </p>
            <form
              className="booking-native-form"
              onSubmit={submit}
              aria-busy={pending}
              noValidate
            >
              <fieldset disabled={pending}>
                <TextField
                  id="booking-name"
                  label="Full name"
                  name="name"
                  autoComplete="name"
                  required
                  error={Boolean(fieldErrors.name)}
                  helperText={fieldErrors.name}
                  onChange={() => clearField("name")}
                  slotProps={{
                    htmlInput: {
                      minLength: 2,
                      maxLength: 100,
                      pattern: String.raw`.*\S.*\S.*`,
                    },
                  }}
                />
                <TextField
                  id="booking-phone"
                  label="Mobile number"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  error={Boolean(fieldErrors.phone)}
                  helperText={fieldErrors.phone}
                  onChange={() => clearField("phone")}
                  slotProps={{ htmlInput: { maxLength: 30, inputMode: "tel" } }}
                />
                <TextField
                  id="booking-email"
                  label={online ? "Email address" : "Email address (optional)"}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required={online}
                  error={Boolean(fieldErrors.email)}
                  helperText={fieldErrors.email}
                  onChange={() => clearField("email")}
                  slotProps={{ htmlInput: { maxLength: 200 } }}
                />
                <TextField
                  id="booking-treatment"
                  select
                  label="Dental treatment"
                  name="treatment"
                  defaultValue=""
                  error={Boolean(fieldErrors.treatment)}
                  helperText={fieldErrors.treatment}
                  onChange={() => clearField("treatment")}
                  slotProps={{ select: selectProps }}
                >
                  {treatments.map(({ slug, title }) => (
                    <MenuItem key={slug} value={slug}>
                      {title}
                    </MenuItem>
                  ))}
                </TextField>
                <div className="booking-preferences">
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      className="booking-date-field"
                      label="Preferred date"
                      value={preferredDate}
                      format="dd/MM/yyyy"
                      minDate={parseISO(todayIndia())}
                      maxDate={parseISO(maxBookingDate())}
                      disabled={pending}
                      onChange={(date) => {
                        setPreferredDate(date);
                        clearField("date");
                      }}
                      slotProps={{
                        textField: {
                          required: true,
                          fullWidth: true,
                          size: "small",
                          error: Boolean(fieldErrors.date) || undefined,
                          helperText: fieldErrors.date,
                        },
                      }}
                    />
                  </LocalizationProvider>
                  <TextField
                    id="booking-time"
                    select
                    label="Preferred time"
                    name="time"
                    defaultValue=""
                    error={Boolean(fieldErrors.time)}
                    helperText={fieldErrors.time}
                    onChange={() => clearField("time")}
                    slotProps={{ select: selectProps }}
                  >
                    {appointmentWindows.map((time) => (
                      <MenuItem key={time} value={time}>
                        {time}
                      </MenuItem>
                    ))}
                  </TextField>
                </div>
                <TextField
                  id="booking-message"
                  label="Message (optional)"
                  name="message"
                  multiline
                  minRows={3}
                  slotProps={{ htmlInput: { maxLength: 1000 } }}
                />
                <FormControlLabel
                  className="clinic-consent-field"
                  control={
                    <Checkbox
                      id="booking-consent"
                      name="consent"
                      required
                      onChange={() => clearField("consent")}
                      slotProps={{
                        input: {
                          "aria-describedby": fieldErrors.consent
                            ? "booking-consent-error"
                            : undefined,
                        },
                      }}
                    />
                  }
                  label="I agree to share these details with RM Dental Care."
                />
                {fieldErrors.consent && (
                  <FormHelperText id="booking-consent-error" error>
                    {fieldErrors.consent}
                  </FormHelperText>
                )}
              </fieldset>
              <Link className="text-link" href="/privacy" target="_blank">
                Read the privacy notice
              </Link>
              <button type="submit" className="button" disabled={pending}>
                {pending
                  ? "Sending request…"
                  : online
                    ? "Send appointment request"
                    : "Continue to WhatsApp"}
              </button>
              {status?.kind === "error" && (
                <p className="booking-error" role="alert">
                  {status.text}
                </p>
              )}
              {!online && (
                <p>Review your request in WhatsApp before sending it.</p>
              )}
              {online && (
                <a className="text-link" href={site.whatsapp}>
                  Message the clinic on WhatsApp
                </a>
              )}
            </form>
            <p className="sr-only" role="status">
              {pending ? "Sending your appointment request." : ""}
            </p>
          </>
        )}
      </div>
    </Drawer>
  );
}
