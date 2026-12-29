// Cloudflare Pages Function: POST /api/termin -> e-mail preko Resenda.
// Varijable (Cloudflare > Pages > Settings): RESEND_API_KEY (secret), po želji MAIL_TO i MAIL_FROM.
const json = (success, status = 200) => Response.json({ success }, { status });

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY) return json(false, 503);
  let d;
  try {
    d = await request.json();
  } catch {
    return json(false, 400);
  }
  const get = (k, max = 200) => String(d?.[k] ?? "").trim().slice(0, max);
  if (get("botcheck")) return json(true);
  const [termin, ime, telefon, mjesto, usluga, email, napomena] =
    ["termin", "ime", "telefon", "mjesto", "usluga", "email", "napomena"].map((k) => get(k, k === "napomena" ? 2000 : 200));
  if (!termin || !ime || !telefon || !mjesto) return json(false, 400);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM || "BeGood <zahtjevi@begoodfasade.com>",
      to: env.MAIL_TO || "info.begood.doo@gmail.com",
      subject: `Zahtjev za termin: ${termin} – ${ime}`.replace(/[\r\n]+/g, " "),
      text: `Termin: ${termin}\nIme: ${ime}\nTelefon: ${telefon}\nE-mail: ${email || "-"}\nMjesto: ${mjesto}\nUsluga: ${usluga}\nNapomena: ${napomena || "-"}`,
      ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && { reply_to: email }),
    }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text());
  return res.ok ? json(true) : json(false, 502);
}
