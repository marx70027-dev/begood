"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { hr, enUS } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import Confetti from "./confetti";
import { Calendar } from "./calendar";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola",
  "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
  "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados",
  "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei",
  "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
  "Cameroon", "Canada", "Central African Republic", "Chad", "Chile",
  "China", "Colombia", "Comoros", "Congo (Brazzaville)", "Congo (Kinshasa)",
  "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia",
  "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador",
  "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
  "Eswatini", "Ethiopia", "Fiji", "Finland", "France",
  "Gabon", "Gambia", "Georgia", "Germany", "Ghana",
  "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau",
  "Guyana", "Haiti", "Honduras", "Hungary", "Iceland",
  "India", "Indonesia", "Iran", "Iraq", "Ireland",
  "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan",
  "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo",
  "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon",
  "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania",
  "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives",
  "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius",
  "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia",
  "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia",
  "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua",
  "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway",
  "Oman", "Pakistan", "Palau", "Palestine", "Panama",
  "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland",
  "Portugal", "Qatar", "Romania", "Russia", "Rwanda",
  "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino",
  "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles",
  "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands",
  "Somalia", "South Africa", "South Korea", "South Sudan", "Spain",
  "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
  "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand",
  "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia",
  "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
  "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen",
  "Zambia", "Zimbabwe",
];

const BUSINESS_TYPES = [
  "Restaurant / Cafe", "Retail / Shop", "Beauty Salon / Barbershop",
  "Fitness / Gym", "Legal Services / Law Firm", "Medical Practice",
  "Construction / Trades", "IT / Technology", "Marketing / Agency",
  "Photography / Videography", "Education / Courses", "E-commerce / Online Store",
  "Real Estate", "Tourism / Hospitality", "Other",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  company: string;
  businessType: string;
  serviceNeeded: string;
  goals: string;
  message: string;
  honey: string;
}

const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function BusinessForm() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", country: "", company: "",
    businessType: "", serviceNeeded: "",
    goals: "", message: "", honey: "",
  });
  const [callDate, setCallDate] = useState<Date | undefined>(undefined);
  const [callDateOpen, setCallDateOpen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitCount, setSubmitCount] = useState(0);
  const formStartTime = useRef(0);
  const lastSubmitTime = useRef(0);

  useEffect(() => {
    formStartTime.current = Date.now();
  }, []);

  const validate = useCallback((): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = t.errorNameRequired;
    if (!form.phone.trim()) e.phone = t.errorPhoneRequired;
    else if (!PHONE_REGEX.test(form.phone.trim())) e.phone = t.errorPhoneInvalid;
    if (!form.country) e.country = t.errorCountryRequired;
    if (!form.businessType) e.businessType = t.errorBusinessRequired;
    if (form.email.trim() && !EMAIL_REGEX.test(form.email.trim())) e.email = t.errorEmailInvalid;
    if (form.message.length > 1000) e.message = t.errorMessageTooLong;
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form, t]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.honey) return;

    const now = Date.now();
    const elapsed = now - formStartTime.current;
    if (elapsed < 3000) return;

    if (now - lastSubmitTime.current < 5000) return;

    if (submitCount >= 5) return;

    if (!validate()) return;

    setSubmitting(true);
    setSubmitError("");
    lastSubmitTime.current = now;
    setSubmitCount((c) => c + 1);

    fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        country: form.country,
        company: form.company.trim(),
        businessType: form.businessType,
        serviceNeeded: form.serviceNeeded,
        goals: form.goals.trim(),
        message: form.message.trim(),
        preferredCallDate: callDate ? format(callDate, "yyyy-MM-dd") : "",
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        setSubmitted(true);
      })
      .catch(() => {
        setSubmitError(t.submitError);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-center p-6 py-20"
      >
        <Confetti />
        <div className="text-center max-w-md">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
            className="text-6xl mb-6"
            aria-hidden="true"
          >
            ✅
          </motion.div>
          <h2 className="text-3xl font-black text-foreground mb-4" style={{ fontFamily: headingFont }}>
            {t.thankYouTitle}
          </h2>
          <p className="text-foreground/60 text-lg">{t.thankYouBody}</p>
          <div className="mt-8 bg-foreground/5 border border-border/60 rounded-xl p-4 text-left">
            <p className="text-foreground/40 text-xs uppercase tracking-wider mb-2">{t.yourDetails}</p>
            <p className="text-foreground text-sm">📱 {form.phone}</p>
            <p className="text-foreground text-sm">🌍 {form.country}</p>
            <p className="text-foreground text-sm">💼 {form.businessType}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div id="contact-form" className="py-6">
      <motion.form
        onSubmit={handleSubmit}
        className="relative bg-foreground/[0.03] border border-border/60 rounded-2xl p-6 md:p-8 space-y-6"
        autoComplete="off"
        noValidate
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
      >
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            value={form.honey}
            onChange={(e) => update("honey", e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Field variants={fieldVariants} label={t.nameLabel} required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder={t.namePlaceholder}
              maxLength={120}
              className={inputClass(!!errors.name)}
            />
          </Field>

          <Field variants={fieldVariants} label={t.emailLabel} error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder={t.emailPlaceholder}
              maxLength={160}
              className={inputClass(!!errors.email)}
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Field variants={fieldVariants} label={t.phoneLabel} required error={errors.phone}>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder={t.phonePlaceholder}
              maxLength={25}
              className={inputClass(!!errors.phone)}
            />
          </Field>

          <Field variants={fieldVariants} label={t.countryLabel} required error={errors.country}>
            <select
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              className={selectClass(!!errors.country)}
            >
              <option value="">{t.countryPlaceholder}</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field variants={fieldVariants} label={t.companyLabel}>
          <input
            type="text"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            placeholder={t.companyPlaceholder}
            maxLength={200}
            className={inputClass()}
          />
        </Field>

        <Field variants={fieldVariants} label={t.businessLabel} required error={errors.businessType}>
          <select
            value={form.businessType}
            onChange={(e) => update("businessType", e.target.value)}
            className={selectClass(!!errors.businessType)}
          >
            <option value="">{t.businessPlaceholder}</option>
            {BUSINESS_TYPES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </Field>

        <Field variants={fieldVariants} label={t.serviceNeededLabel}>
          <select
            value={form.serviceNeeded}
            onChange={(e) => update("serviceNeeded", e.target.value)}
            className={selectClass()}
          >
            <option value="">{t.serviceNeededPlaceholder}</option>
            {t.serviceNeededOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>

        <Field variants={fieldVariants} label={t.callDateLabel}>
          <Popover open={callDateOpen} onOpenChange={setCallDateOpen}>
            <PopoverTrigger
              render={
                <button type="button" className={`${selectClass()} flex items-center justify-between gap-2`}>
                  <span className={callDate ? "" : "text-foreground/35"}>
                    {callDate ? format(callDate, "PPP", { locale: lang === "hr" ? hr : enUS }) : t.callDatePlaceholder}
                  </span>
                  <CalendarIcon
                    className={`size-4 text-foreground/50 shrink-0 transition-transform duration-200 ${callDateOpen ? "rotate-12 scale-110" : ""}`}
                  />
                </button>
              }
            />
            <PopoverContent align="start" className="w-auto p-0">
              <Calendar
                mode="single"
                selected={callDate}
                onSelect={(d) => {
                  setCallDate(d);
                  setCallDateOpen(false);
                }}
                disabled={{ before: new Date() }}
                locale={lang === "hr" ? hr : enUS}
              />
            </PopoverContent>
          </Popover>
        </Field>

        <Field variants={fieldVariants} label={t.goalsLabel}>
          <textarea
            value={form.goals}
            onChange={(e) => update("goals", e.target.value)}
            placeholder={t.goalsPlaceholder}
            maxLength={500}
            rows={2}
            className={`${inputClass()} resize-none`}
          />
        </Field>

        <Field variants={fieldVariants} label={t.messageLabel} error={errors.message}>
          <textarea
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={t.messagePlaceholder}
            maxLength={1000}
            rows={3}
            className={`${inputClass(!!errors.message)} resize-none`}
          />
          <p className="text-foreground/30 text-xs text-right mt-1">{form.message.length}/1000</p>
        </Field>

        {submitError && <p className="text-red-400 text-sm text-center">{submitError}</p>}

        <motion.button
          variants={fieldVariants}
          whileHover={{ scale: submitting || submitCount >= 5 ? 1 : 1.02 }}
          whileTap={{ scale: submitting || submitCount >= 5 ? 1 : 0.98 }}
          type="submit"
          disabled={submitting || submitCount >= 5}
          className="w-full bg-foreground text-background font-black text-lg py-4 rounded-xl hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? t.submittingBtn : submitCount >= 5 ? t.tooManyBtn : t.submitBtn}
        </motion.button>

        <p className="text-foreground/40 text-xs text-center">{t.privacyNote}</p>
      </motion.form>
    </div>
  );
}

const fieldVariants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

function inputClass(hasError = false) {
  return `w-full bg-foreground/[0.05] border ${hasError ? "border-red-400" : "border-border/60"} rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/35 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10`;
}

function selectClass(hasError = false) {
  return `w-full bg-foreground/[0.05] border ${hasError ? "border-red-400" : "border-border/60"} rounded-xl px-4 py-3 text-foreground transition-[border-color,box-shadow] duration-150 focus:outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10 cursor-pointer [&>option]:bg-background [&>option]:text-foreground`;
}

function Field({
  label,
  required,
  error,
  variants,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  variants: typeof fieldVariants;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={variants}>
      <label className="block text-foreground/80 text-sm font-bold mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </motion.div>
  );
}
