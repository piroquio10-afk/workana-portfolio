"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { contactLimits, validateContact, type ContactErrors, type ContactPayload } from "@/lib/contact";
import { easeOutExpo } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = keyof ContactErrors;

const empty: ContactPayload = { name: "", email: "", inquiry: "", message: "", company: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const uid = useId();

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    const field = e.target.name as FieldName;
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validateContact(next)[field] }));
  };

  const blur = (field: FieldName) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateContact(values)[field] }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, inquiry: true, message: true });
    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch (err) {
      setServerMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="flex min-h-[28rem] flex-col items-start justify-center rounded-[14px] border border-teal/30 bg-teal/[0.04] p-8 md:p-12"
          >
            <motion.span
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
              className="grid size-14 place-items-center rounded-full bg-teal text-on-teal shadow-[0_0_50px_rgba(43,191,174,0.5)]"
            >
              <Check className="size-6" aria-hidden />
            </motion.span>
            <h3 className="mt-8 font-display text-3xl font-medium tracking-[-0.03em]">Message sent.</h3>
            <p className="mt-3 max-w-sm text-muted">Thank you for reaching out — your message is on its way to my inbox.</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 text-sm text-teal-bright underline-offset-4 hover:underline"
              data-cursor="link"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-2"
            aria-describedby={status === "error" ? `${uid}-server` : undefined}
          >
            <div className="grid gap-x-8 md:grid-cols-2">
              <Field id={`${uid}-name`} name="name" label="Your name" autoComplete="name" value={values.name} error={errors.name} onChange={update} onBlur={() => blur("name")} maxLength={contactLimits.name} />
              <Field id={`${uid}-email`} name="email" type="email" label="Email" autoComplete="email" value={values.email} error={errors.email} onChange={update} onBlur={() => blur("email")} maxLength={contactLimits.email} />
            </div>
            <Field id={`${uid}-inquiry`} name="inquiry" label="Project or inquiry" placeholder="A new product, a role, a collaboration…" value={values.inquiry} error={errors.inquiry} onChange={update} onBlur={() => blur("inquiry")} maxLength={contactLimits.inquiry} />
            <Field
              id={`${uid}-message`}
              name="message"
              label="Message"
              multiline
              value={values.message}
              error={errors.message}
              onChange={update}
              onBlur={() => blur("message")}
              maxLength={contactLimits.message}
              counter={`${values.message.length} / ${contactLimits.message}`}
            />

            {/* Honeypot */}
            <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
              <label>
                Company
                <input tabIndex={-1} autoComplete="off" name="company" value={values.company} onChange={update} />
              </label>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <motion.p
                  id={`${uid}-server`}
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-start gap-3 overflow-hidden rounded-xl border border-red-400/30 bg-red-400/[0.06] p-4 text-sm text-red-200"
                >
                  <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                  <span>{serverMessage}</span>
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-6 pt-6">
              <p className="max-w-xs text-xs leading-relaxed text-subtle">Your details are only used to reply to your message.</p>
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  data-cursor="button"
                  className="group relative inline-flex h-16 items-center gap-4 overflow-hidden rounded-full bg-teal pl-8 pr-3 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-on-teal transition-opacity disabled:opacity-80"
                >
                  <span aria-hidden className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-[650ms] ease-[var(--ease-out)] group-hover:translate-y-0" />
                  <span className="relative">{status === "submitting" ? "Sending…" : "Send message"}</span>
                  <span className="relative grid size-10 place-items-center rounded-full bg-on-teal text-teal">
                    {status === "submitting" ? (
                      <LoaderCircle className="size-4 animate-spin" aria-hidden />
                    ) : (
                      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                    )}
                  </span>
                </button>
              </Magnetic>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  multiline?: boolean;
  maxLength?: number;
  counter?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
}

function Field({ id, name, label, value, error, type = "text", placeholder, autoComplete, multiline, maxLength, counter, onChange, onBlur }: FieldProps) {
  const errId = `${id}-error`;
  const common = {
    id,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    maxLength,
    autoComplete,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
    className:
      "peer w-full resize-none bg-transparent pb-3 pt-2 text-[1.05rem] text-fg placeholder:text-white/25 focus:outline-none",
  };
  return (
    <div className="group relative pt-5">
      <label htmlFor={id} className="eyebrow flex items-center justify-between text-muted transition-colors group-focus-within:text-teal">
        <span>{label}</span>
        {counter && <span className="normal-case tracking-normal text-subtle">{counter}</span>}
      </label>
      <div className="relative">
        {multiline ? <textarea rows={5} {...common} /> : <input type={type} {...common} />}
        <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px transition-colors", error ? "bg-red-400/60" : "bg-white/15")} />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-teal shadow-[0_0_10px_rgba(43,191,174,0.7)] transition-transform duration-500 ease-[var(--ease-out)] peer-focus:scale-x-100"
        />
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.3 }}
            className="pt-2 text-[0.8rem] text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
