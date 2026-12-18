import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { motion } from "framer-motion";
import { CircleCheck, MessageCircle } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { cn } from "../utils/cn";
import { fill, formatDateLong, todayISO, whatsappUrl } from "../utils/helpers";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

interface BookingProps {
  service: string;
  onServiceChange: (value: string) => void;
}

type Errors = Partial<Record<"name" | "phone" | "date", string>>;

const fieldBase =
  "w-full border bg-white px-4 py-3.5 text-[15px] text-obsidian placeholder:text-obsidian/35 transition-colors focus:border-obsidian focus:outline-none";

function Field({
  label,
  htmlFor,
  required,
  optionalLabel,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optionalLabel?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-baseline justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-obsidian/70"
      >
        <span>
          {label}
          {required && <span className="ml-1 text-gold-deep">*</span>}
        </span>
        {optionalLabel && (
          <span className="font-normal normal-case tracking-normal text-obsidian/40">
            {optionalLabel}
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-[13px] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Booking({ service, onServiceChange }: BookingProps) {
  const { serviceCategories, timeSlots, content } = salonConfig;
  const t = content.booking;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState(timeSlots[0]?.label ?? "");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [waLink, setWaLink] = useState<string | null>(null);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!name.trim()) next.name = t.errors.name;
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15 || !/^[+\d\s\-()]+$/.test(phone.trim())) {
      next.phone = t.errors.phone;
    }
    if (!date || date < todayISO()) next.date = t.errors.date;
    return next;
  };

  const buildMessage = () => {
    const m = t.message;
    const lines = [
      fill(m.intro),
      "",
      `*${m.name}:* ${name.trim()}`,
      `*${m.phone}:* ${phone.trim()}`,
    ];
    if (service) lines.push(`*${m.service}:* ${service}`);
    lines.push(`*${m.date}:* ${formatDateLong(date)}`);
    if (time) lines.push(`*${m.time}:* ${time}`);
    if (notes.trim()) lines.push(`*${m.notes}:* ${notes.trim()}`);
    return lines.join("\n");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const url = whatsappUrl(buildMessage());
    setWaLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const errorClass = (key: keyof Errors) =>
    errors[key] ? "border-red-700" : "border-obsidian/20";

  return (
    <section id="booking" className="border-t border-obsidian/10 bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtitle={t.subheading} />
          <Reveal delay={0.1}>
            <ol className="mt-10 space-y-5">
              {t.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold font-serif text-lg text-gold-deep">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-[15px] text-obsidian/75">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border border-obsidian/10 bg-beige/40 p-6 sm:p-10">
            {waLink && (
              <motion.div
                role="status"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex items-start gap-4 border border-gold bg-ivory p-5"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-[15px] leading-relaxed text-obsidian">{t.confirmation}</p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-deep underline underline-offset-4 hover:text-obsidian"
                  >
                    {t.reopen}
                  </a>
                </div>
              </motion.div>
            )}

            <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <Field label={t.labels.name} htmlFor="b-name" required error={errors.name}>
                  <input
                    id="b-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.placeholders.name}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "b-name-error" : undefined}
                    className={cn(fieldBase, errorClass("name"))}
                  />
                </Field>
              </div>

              <div className="sm:col-span-1">
                <Field label={t.labels.phone} htmlFor="b-phone" required error={errors.phone}>
                  <input
                    id="b-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.placeholders.phone}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "b-phone-error" : undefined}
                    className={cn(fieldBase, errorClass("phone"))}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field label={t.labels.service} htmlFor="b-service">
                  <select
                    id="b-service"
                    value={service}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className={cn(fieldBase, "border-obsidian/20", !service && "text-obsidian/45")}
                  >
                    <option value="">{t.placeholders.service}</option>
                    {serviceCategories.map((s) => (
                      <option key={s.id} value={s.title} className="text-obsidian">
                        {s.title}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="sm:col-span-1">
                <Field label={t.labels.date} htmlFor="b-date" error={errors.date}>
                  <input
                    id="b-date"
                    type="date"
                    min={todayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? "b-date-error" : undefined}
                    className={cn(fieldBase, errorClass("date"))}
                  />
                </Field>
              </div>

              <div className="sm:col-span-1">
                <Field label={t.labels.time} htmlFor="b-time">
                  <select
                    id="b-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={cn(fieldBase, "border-obsidian/20")}
                  >
                    {timeSlots.map((s) => (
                      <option key={s.label} value={s.label}>
                        {s.hint ? `${s.label} (${s.hint})` : s.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field label={t.labels.notes} htmlFor="b-notes" optionalLabel={t.optional}>
                  <textarea
                    id="b-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.placeholders.notes}
                    className={cn(fieldBase, "resize-none border-obsidian/20")}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" variant="dark" className="w-full">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.submit}
                </Button>
                <p className="mt-4 text-center text-[12px] text-obsidian/50">{t.privacyNote}</p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
