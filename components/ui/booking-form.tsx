"use client";

import { FormEvent, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/app/i18n";

// Javni ključ s web3forms.com (vezan uz e-mail koji prima upite). Bez njega se otvara e-mail aplikacija posjetitelja.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const EMAIL = "be.good.doo@gmail.com";
const SLOTS = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"];

const TEXT = {
  hr: {
    kicker: "Besplatan izvid", title: "Odaberite termin", subtitle: "Odaberite dan i vrijeme dolaska. Termin vrijedi tek kad ga potvrdimo pozivom.",
    locale: "hr-HR", weekdays: ["Po", "Ut", "Sr", "Če", "Pe", "Su", "Ne"], prev: "Prethodni mjesec", next: "Sljedeći mjesec",
    time: "Vrijeme", name: "Ime i prezime", phone: "Telefon", email: "E-mail (nije obavezno)", place: "Kvart ili mjesto", service: "Usluga",
    services: ["Fasada", "Moleraj", "Keramika", "Više usluga"], note: "Napomena (nije obavezno)", send: "Pošalji zahtjev", sending: "Šaljem…",
    pick: "Odaberite dan i vrijeme.", ok: "Zahtjev je poslan. Nazvat ćemo vas radi potvrde termina.",
    mail: "Otvorili smo vašu e-mail aplikaciju. Zahtjev je poslan tek kad tamo pritisnete Pošalji.",
    fail: "Slanje nije uspjelo. Nazovite nas na 099 2263774.", privacy: "Slanjem prihvaćate", policy: "politiku privatnosti",
  },
  en: {
    kicker: "Free site visit", title: "Pick a time", subtitle: "Choose a day and time for our visit. It is confirmed only once we call you.",
    locale: "en-GB", weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], prev: "Previous month", next: "Next month",
    time: "Time", name: "Full name", phone: "Phone", email: "E-mail (optional)", place: "Neighbourhood or town", service: "Service",
    services: ["Facade", "Painting", "Tiling", "Several services"], note: "Note (optional)", send: "Send request", sending: "Sending…",
    pick: "Pick a day and a time.", ok: "Request sent. We will call you to confirm.",
    mail: "We opened your e-mail app. The request is sent only once you press Send there.",
    fail: "Sending failed. Call us on 099 2263774.", privacy: "By sending you accept the", policy: "privacy policy",
  },
};

const field = "w-full min-h-12 rounded-lg border border-[#0B1F3D]/20 bg-white px-4 text-base text-[#0B1F3D] focus:outline-2 focus:outline-[#D4A64A]";

export default function BookingForm() {
  const { lang } = useLang();
  const x = TEXT[lang];
  // Datum se čita tek u pregledniku, da statički build ne "zamrzne" današnji dan.
  const [today, setToday] = useState<Date | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState("");
  const [status, setStatus] = useState<"" | "pick" | "sending" | "ok" | "mail" | "fail">("");

  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(now);
    setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!day || !slot) return setStatus("pick");
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (d.botcheck) return;
    const when = `${day.toLocaleDateString("hr-HR")} u ${slot}`;
    const subject = `Zahtjev za termin: ${when} – ${d.ime}`;
    const body = `Termin: ${when}\nIme: ${d.ime}\nTelefon: ${d.telefon}\nE-mail: ${d.email || "-"}\nMjesto: ${d.mjesto}\nUsluga: ${d.usluga}\nNapomena: ${d.napomena || "-"}`;

    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return setStatus("mail");
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, message: body, from_name: "begoodfasade.com", ...(d.email && { email: d.email }) }),
      });
      if (!(await res.json()).success) return setStatus("fail");
      form.reset();
      setDay(null);
      setSlot("");
      setStatus("ok");
    } catch {
      setStatus("fail");
    }
  }

  const year = month?.getFullYear() ?? 0;
  const m = month?.getMonth() ?? 0;
  const offset = month ? (month.getDay() + 6) % 7 : 0;
  const count = month ? new Date(year, m + 1, 0).getDate() : 0;
  const atStart = !today || !month || month <= today;
  const atEnd = !today || !month || month >= new Date(today.getFullYear(), today.getMonth() + 3, 1);

  return (
    <section id="termin" className="scroll-mt-[68px] bg-white py-20 px-4 sm:px-[6%]">
      <div className="text-center mb-10">
        <span className="text-[#D4A64A] text-xs font-black tracking-[3px] uppercase block mb-2">{x.kicker}</span>
        <h2 className="text-4xl md:text-5xl font-black text-[#0B1F3D]">{x.title}</h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">{x.subtitle}</p>
      </div>
      <form onSubmit={submit} className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-center justify-between mb-3">
            <button type="button" aria-label={x.prev} disabled={atStart} onClick={() => setMonth(new Date(year, m - 1, 1))}
              className="size-11 grid place-items-center rounded-lg border border-[#0B1F3D]/20 text-[#0B1F3D] disabled:opacity-30 cursor-pointer"><ChevronLeft className="size-5" /></button>
            <p className="font-black text-[#0B1F3D] capitalize">{month?.toLocaleDateString(x.locale, { month: "long", year: "numeric" })}</p>
            <button type="button" aria-label={x.next} disabled={atEnd} onClick={() => setMonth(new Date(year, m + 1, 1))}
              className="size-11 grid place-items-center rounded-lg border border-[#0B1F3D]/20 text-[#0B1F3D] disabled:opacity-30 cursor-pointer"><ChevronRight className="size-5" /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {x.weekdays.map((w) => <span key={w} className="text-xs font-bold text-gray-400 py-1">{w}</span>)}
            {Array.from({ length: offset }, (_, i) => <span key={`e${i}`} />)}
            {Array.from({ length: count }, (_, i) => {
              const date = new Date(year, m, i + 1);
              const off = !today || date <= today || date.getDay() === 0;
              const on = day?.getTime() === date.getTime();
              return (
                <button key={i} type="button" disabled={off} aria-pressed={on} aria-label={date.toLocaleDateString(x.locale)}
                  onClick={() => { setDay(date); setStatus(""); }}
                  className={`aspect-square min-h-10 rounded-lg text-sm font-bold ${on ? "bg-[#D4A64A] text-[#0B1F3D]" : off ? "text-gray-300" : "bg-[#0B1F3D]/5 text-[#0B1F3D] hover:bg-[#D4A64A]/40 cursor-pointer"}`}>
                  {i + 1}
                </button>
              );
            })}
          </div>
          <p className="font-bold text-[#0B1F3D] mt-5 mb-2">{x.time}</p>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map((s) => (
              <button key={s} type="button" aria-pressed={slot === s} onClick={() => { setSlot(s); setStatus(""); }}
                className={`min-h-11 rounded-lg font-bold cursor-pointer ${slot === s ? "bg-[#D4A64A] text-[#0B1F3D]" : "bg-[#0B1F3D]/5 text-[#0B1F3D]"}`}>{s}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <input name="ime" required autoComplete="name" placeholder={x.name} aria-label={x.name} className={field} />
          <input name="telefon" type="tel" required autoComplete="tel" placeholder={x.phone} aria-label={x.phone} className={field} />
          <input name="email" type="email" autoComplete="email" placeholder={x.email} aria-label={x.email} className={field} />
          <input name="mjesto" required placeholder={x.place} aria-label={x.place} className={field} />
          <select name="usluga" aria-label={x.service} className={field}>
            {x.services.map((s) => <option key={s}>{s}</option>)}
          </select>
          <textarea name="napomena" rows={3} placeholder={x.note} aria-label={x.note} className={`${field} py-3`} />
          <input name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={status === "sending"}
            className="min-h-12 rounded-lg bg-[#D4A64A] text-[#0B1F3D] font-black hover:bg-[#0B1F3D] hover:text-white transition-colors cursor-pointer disabled:opacity-60">
            {status === "sending" ? x.sending : x.send}
          </button>
          <p aria-live="polite" className="text-sm font-semibold text-[#0B1F3D] min-h-5">
            {status && status !== "sending" ? x[status] : ""}
          </p>
          <p className="text-xs text-gray-500">{x.privacy} <a href="/privatnost/" className="underline">{x.policy}</a>.</p>
        </div>
      </form>
    </section>
  );
}
