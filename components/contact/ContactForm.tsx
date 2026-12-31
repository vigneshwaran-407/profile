"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState, type FormEvent } from "react";
import { useToast } from "@/components/ui/Toast";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const topics = ["Say hello", "Study group", "Volunteering", "Collaboration", "Guidance for juniors"];

type Fields = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please share your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right.";
  if (f.message.trim().length < 10) e.message = "Please write a short message (10+ characters).";
  return e;
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  textarea,
  optional,
}: {
  label: string;
  name: keyof Fields;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  textarea?: boolean;
  optional?: boolean;
}) {
  const id = useId();
  const shared = {
    id,
    name,
    value,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    onBlur,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-err` : undefined,
    className: cn(
      "w-full border-b bg-transparent py-3 text-lead outline-none transition-colors placeholder:text-subtle/60",
      error ? "border-signal" : "border-stroke-strong focus:border-fg",
      textarea && "min-h-36 resize-none",
    ),
  };

  return (
    <div>
      <label htmlFor={id} className="caption flex justify-between">
        <span>
          {label}
          {optional && " (optional)"}
        </span>
        {textarea && <span className="tabular-nums">{value.length}/1200</span>}
      </label>
      {textarea ? (
        <textarea {...shared} maxLength={1200} rows={5} />
      ) : (
        <input {...shared} type={type} autoComplete={name === "company" ? "organization" : name} />
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="caption overflow-hidden pt-2 text-fg normal-case"
          >
            <span className="text-signal">×</span> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", company: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [picked, setPicked] = useState<string[]>(["Say hello"]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const toast = useToast();

  const errors = validate(fields);
  const visibleErrors = Object.fromEntries(
    Object.entries(errors).filter(([k]) => touched[k as keyof Fields]),
  ) as Errors;

  const set = (k: keyof Fields) => (v: string) => setFields((f) => ({ ...f, [k]: v }));
  const touch = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) {
      toast({ title: "Almost there", description: "Please fix the highlighted fields.", tone: "info" });
      return;
    }
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 600));
    const body = [
      fields.message,
      "",
      `— ${fields.name}${fields.company ? `, ${fields.company}` : ""} (${fields.email})`,
      `About: ${picked.join(", ") || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Message from ${fields.name}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
    toast({ title: "Message ready to send", description: "Your email app should open with everything filled in." });
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div key="sent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16">
          <p className="caption">Drafted</p>
          <h3 className="mt-4 font-serif text-h2">Thank you, {fields.name.split(" ")[0]}.</h3>
          <p className="mt-3 max-w-md text-muted">
            Your message is waiting in your email app. I usually reply within a day or two.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFields({ name: "", email: "", company: "", message: "" });
              setTouched({});
            }}
            className="link mt-8 text-sm"
          >
            Write another →
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="space-y-10">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-6">
            <Field label="Name" name="name" value={fields.name} error={visibleErrors.name} onChange={set("name")} onBlur={touch("name")} />
            <Field label="Email" name="email" type="email" value={fields.email} error={visibleErrors.email} onChange={set("email")} onBlur={touch("email")} />
          </div>
          <Field label="College / organisation" name="company" optional value={fields.company} onChange={set("company")} onBlur={touch("company")} />

          <fieldset>
            <legend className="caption">
              Regarding
            </legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.map((s) => {
                const active = picked.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition-colors",
                      active ? "border-fg bg-fg text-bg" : "border-stroke-strong text-muted hover:border-fg hover:text-fg",
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <Field label="Message" name="message" textarea value={fields.message} error={visibleErrors.message} onChange={set("message")} onBlur={touch("message")} />

          <div className="flex flex-col-reverse items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="caption">Opens your email app · nothing is stored</p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-[color-mix(in_oklab,var(--fg)_82%,var(--bg))] disabled:opacity-60"
            >
              {status === "sending" ? "Preparing…" : "Send message"}
              <span aria-hidden className="transition-transform duration-[var(--dur-2)] group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
