"use client";

import Link from "next/link";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Drawer from "@mui/material/Drawer";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import MenuItem from "@mui/material/MenuItem";
import FormHelperText from "@mui/material/FormHelperText";
import FormControlLabel from "@mui/material/FormControlLabel";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, isValid, parseISO } from "date-fns";
import { X } from "lucide-react";
import { Field } from "@/components/ui/field";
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
  todayIndia,
} from "@/lib/validations";

const theme = createTheme({
  palette: { mode: "light", primary: { main: "#185a82" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "Montserrat, Arial, sans-serif" },
});

export default function AppointmentDrawer({
  open,
  online,
  onClose,
}: {
  open: boolean;
  online: boolean;
  onClose: () => void;
}) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <Drawer
          anchor="right"
          open={open}
          onClose={onClose}
          slotProps={{
            paper: {
              className: "booking-drawer",
              role: "dialog",
              "aria-modal": true,
              "aria-labelledby": "booking-drawer-title",
            },
          }}
        >
          <div className="booking-drawer-header">
            <h2 id="booking-drawer-title">Request an appointment</h2>
            <button
              type="button"
              className="icon-button"
              aria-label="Close booking drawer"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>
          <BookingFields online={online} />
        </Drawer>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}

type FieldName =
  "name" | "phone" | "email" | "treatment" | "date" | "time" | "consent";
type FieldErrors = Partial<Record<FieldName, string>>;

function BookingFields({ online }: { online: boolean }) {
  const [date, setDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const request = useRef<{ fields: string; id: string } | null>(null);
  const minDate = todayIndia();
  const maxDate = maxBookingDate();

  function clearError(field: FieldName) {
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || sent) return;

    const form = new FormData(event.currentTarget);
    const day = date && isValid(date) ? format(date, "yyyy-MM-dd") : "";
    const mobile = indianMobileSchema.safeParse(
      String(form.get("phone") ?? ""),
    );
    const email = String(form.get("email") ?? "").trim();
    const fields = {
      branch: locations[0].slug,
      dentist: "no-preference",
      name: String(form.get("name") ?? "").trim(),
      phone: mobile.success ? mobile.data : "",
      email,
      treatment: String(form.get("treatment") ?? ""),
      date: day,
      time: String(form.get("time") ?? ""),
      consent: form.get("consent") === "on",
    };
    const treatment = treatments.find(({ slug }) => slug === fields.treatment);
    const nextErrors: FieldErrors = {};
    if (fields.name.length < 2) nextErrors.name = "Enter your full name.";
    if (!mobile.success) nextErrors.phone = mobile.error.issues[0].message;
    if (online || email) {
      const parsedEmail = bookingEmailSchema.safeParse(email);
      if (!parsedEmail.success)
        nextErrors.email = parsedEmail.error.issues[0].message;
    }
    if (!treatment) nextErrors.treatment = "Choose a treatment.";
    if (!day || day < minDate || day > maxDate)
      nextErrors.date = "Choose a date within the next 180 days.";
    if (!appointmentWindows.includes(fields.time))
      nextErrors.time = "Choose a preferred time window.";
    if (!fields.consent)
      nextErrors.consent =
        "Agree to share the appointment details to continue.";

    setErrors(nextErrors);
    setStatus("");
    const invalid = Object.keys(nextErrors)[0];
    if (invalid) {
      setStatus("Check the highlighted fields.");
      event.currentTarget
        .querySelector<HTMLElement>(
          `[data-booking-field="${invalid}"] :is([role="combobox"], input:not([type="hidden"]), button)`,
        )
        ?.focus();
      return;
    }

    if (!online && treatment) {
      const message = [
        "Hello RM Dental Care, I would like to request an appointment.",
        `Name: ${fields.name}`,
        `Mobile: ${fields.phone}`,
        ...(fields.email ? [`Email: ${fields.email}`] : []),
        `Treatment: ${treatment.title}`,
        `Preferred date: ${format(parseISO(day), "dd MMM yyyy")}`,
        `Preferred time: ${fields.time}`,
      ].join("\n");
      const whatsapp = new URL(site.whatsapp);
      whatsapp.searchParams.set("text", message);
      window.location.href = whatsapp.href;
      return;
    }

    const fingerprint = JSON.stringify(fields);
    if (request.current?.fields !== fingerprint) {
      request.current = { fields: fingerprint, id: crypto.randomUUID() };
    }
    const payload = appointmentSchema.safeParse({
      ...fields,
      requestId: request.current.id,
    });
    if (!payload.success) {
      setStatus(payload.error.issues[0].message);
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload.data),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus(
          result.error ??
            "We could not send your request. Try again or contact the clinic.",
        );
        return;
      }
      setSent(true);
      setStatus(
        `Your request was sent. The clinic will contact you to confirm your appointment. Reference: ${result.reference}.`,
      );
    } catch {
      setStatus(
        "We could not confirm delivery. Try again or contact the clinic.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <p>The clinic will confirm your appointment directly.</p>
      {!sent && (
        <form className="booking-drawer-form" onSubmit={submit} noValidate>
          <div className="booking-contact-fields">
            <Field data-booking-field="name">
              <TextField
                id="booking-name"
                label="Full name"
                name="name"
                autoComplete="name"
                required
                fullWidth
                disabled={pending}
                error={Boolean(errors.name)}
                helperText={errors.name}
                onChange={() => clearError("name")}
                slotProps={{
                  htmlInput: { maxLength: 100, autoCapitalize: "words" },
                }}
              />
            </Field>
            <Field data-booking-field="phone">
              <TextField
                id="booking-phone"
                label="Mobile number"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                fullWidth
                disabled={pending}
                error={Boolean(errors.phone)}
                helperText={errors.phone}
                onChange={() => clearError("phone")}
                slotProps={{
                  htmlInput: { inputMode: "tel", maxLength: 30 },
                }}
              />
            </Field>
            <Field data-booking-field="email">
              <TextField
                id="booking-email"
                label={online ? "Email address" : "Email address (optional)"}
                name="email"
                type="email"
                autoComplete="email"
                required={online}
                fullWidth
                disabled={pending}
                error={Boolean(errors.email)}
                helperText={errors.email}
                onChange={() => clearError("email")}
                slotProps={{
                  htmlInput: {
                    inputMode: "email",
                    autoCapitalize: "none",
                    spellCheck: false,
                    maxLength: 200,
                  },
                }}
              />
            </Field>
          </div>
          <Field data-booking-field="treatment">
            <TextField
              id="booking-treatment"
              select
              label="Treatment"
              name="treatment"
              defaultValue=""
              required
              fullWidth
              disabled={pending}
              error={Boolean(errors.treatment)}
              helperText={errors.treatment}
              onChange={() => clearError("treatment")}
              slotProps={{
                select: {
                  MenuProps: {
                    slotProps: { paper: { sx: { maxHeight: 300 } } },
                  },
                },
              }}
            >
              {treatments.map(({ slug, title }) => (
                <MenuItem key={slug} value={slug}>
                  {title}
                </MenuItem>
              ))}
            </TextField>
          </Field>
          <Field data-booking-field="date">
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Preferred date"
                value={date}
                onChange={(value) => {
                  setDate(value);
                  clearError("date");
                }}
                minDate={parseISO(minDate)}
                maxDate={parseISO(maxDate)}
                format="dd/MM/yyyy"
                disabled={pending}
                slotProps={{
                  textField: {
                    required: true,
                    fullWidth: true,
                    error: Boolean(errors.date),
                    helperText: errors.date,
                  },
                }}
              />
            </LocalizationProvider>
          </Field>
          <Field data-booking-field="time">
            <TextField
              id="booking-time"
              select
              label="Preferred time"
              name="time"
              defaultValue=""
              required
              fullWidth
              disabled={pending}
              error={Boolean(errors.time)}
              helperText={errors.time}
              onChange={() => clearError("time")}
            >
              {appointmentWindows.map((time) => (
                <MenuItem key={time} value={time}>
                  {time}
                </MenuItem>
              ))}
            </TextField>
          </Field>
          <Field className="booking-consent" data-booking-field="consent">
            <FormControlLabel
              control={
                <Checkbox
                  name="consent"
                  required
                  disabled={pending}
                  onChange={() => clearError("consent")}
                  slotProps={{
                    input: {
                      "aria-invalid": Boolean(errors.consent),
                      "aria-describedby": errors.consent
                        ? "booking-consent-error"
                        : undefined,
                    },
                  }}
                />
              }
              label="I agree to share these details with RM Dental Care."
            />
            {errors.consent && (
              <FormHelperText id="booking-consent-error" error>
                {errors.consent}
              </FormHelperText>
            )}
            <Link className="text-link" href="/privacy" target="_blank">
              Read the privacy notice
            </Link>
          </Field>
          <button type="submit" className="button" disabled={pending}>
            {pending
              ? "Sending…"
              : online
                ? "Send appointment request"
                : "Continue to WhatsApp"}
          </button>
          {!online && <p>WhatsApp opens with your request ready to send.</p>}
        </form>
      )}
      <p role="status">{status}</p>
    </>
  );
}
