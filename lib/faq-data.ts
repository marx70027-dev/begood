// Plain (non "use client") data module so the FAQ content can be imported
// both by the client-side i18n dictionaries and directly by Server
// Components that need it at build/request time (e.g. for FAQPage JSON-LD).
export interface FaqItem {
  q: string;
  a: string;
}

export const faqHr: FaqItem[] = [
  { q: "Koliko traje izrada web stranice?", a: "Većina stranica je gotova za 2-6 dana, ovisno o broju stranica. Dat ćemo ti jasan vremenski okvir nakon što vidimo tvoje potrebe." },
  { q: "Koliko košta izrada web stranice?", a: "500 €, ili po dogovoru ovisno o opsegu projekta. Ne radimo složene web aplikacije — fokus je na normalnim, brzim web stranicama." },
  { q: "Moram li ja osigurati sadržaj i slike?", a: "Pomaže ako ih imaš, ali možemo i mi napisati sadržaj i pronaći profesionalne slike. Vodit ćemo te kroz cijeli proces." },
  { q: "Hoće li moja stranica raditi na mobitelu?", a: "Apsolutno. Svaka stranica koju napravimo je potpuno responzivna i izgleda odlično na mobitelima, tabletima i računalima." },
  { q: "Nudite li hosting i održavanje?", a: "Da — hosting i održavanje su uključeni. SSL, sigurnosne kopije, ažuriranja i podrška su pokriveni bez dodatne naplate." },
  { q: "Mogu li sam mijenjati stranicu nakon izrade?", a: "Da. Gradimo na modernim platformama s jednostavnim admin sučeljima. Također osiguravamo kratku obuku kako bi samouvjereno upravljao sadržajem." },
  { q: "Što ako nisam zadovoljan dizajnom?", a: "Uključujemo do 3 kruga revizija. Blisko surađujemo s tobom kako bi finalni rezultat odgovarao tvojoj viziji." },
  { q: "Radite li online trgovine?", a: "Da. Možemo napraviti punu e-commerce funkcionalnost — stranice proizvoda, košaricu, plaćanje i upravljanje narudžbama." },
  { q: "Kako te kontaktiramo nakon upita?", a: "Javljamo se telefonom ili porukom u roku od 24 sata kako bismo dogovorili detalje i sljedeće korake." },
  { q: "Što znači da je stranica 'vidljiva AI alatima'?", a: "Svaka stranica dolazi s llms.txt datotekom, strukturiranim podacima (JSON-LD) i čistim semantičkim HTML-om — to pomaže alatima poput ChatGPT-a i Perplexity da razumiju i preporuče tvoj biznis." },
  { q: "Radite li i za biznise izvan Hrvatske?", a: "Da. Iako smo fokusirani na hrvatsko tržište, gradimo stranice i za klijente iz regije i šire, na hrvatskom ili engleskom jeziku." },
];

export const faqEn: FaqItem[] = [
  { q: "How long does it take to build a website?", a: "Most websites take 2-6 days depending on page count. We'll give you a clear timeline after reviewing your needs." },
  { q: "How much does a website cost?", a: "€500, or by agreement depending on project scope. We don't build complex web applications — the focus is on regular, fast websites." },
  { q: "Do I need to provide content and images?", a: "It helps if you do, but we can also write content and source professional images for you. We'll guide you through the whole process." },
  { q: "Will my website be mobile-friendly?", a: "Absolutely. Every website we build is fully responsive and looks great on phones, tablets, and desktops." },
  { q: "Do you offer hosting and maintenance?", a: "Yes — hosting and maintenance are included. SSL, backups, updates, and support are all covered at no extra cost." },
  { q: "Can I update the website myself after it's built?", a: "Yes. We build on modern platforms with easy-to-use admin panels. We also provide a quick training session so you can manage your content confidently." },
  { q: "What if I'm not happy with the design?", a: "We include up to 3 rounds of revisions. We work closely with you to make sure the final result matches your vision." },
  { q: "Do you build online stores?", a: "Yes. We can build full e-commerce functionality — product pages, cart, checkout, payment integration, and order management." },
  { q: "How do you reach out after I submit the form?", a: "We'll contact you by phone or message within 24 hours to go over the details and next steps." },
  { q: "What does it mean that a site is 'built for AI visibility'?", a: "Every site ships with an llms.txt file, structured data (JSON-LD) and clean semantic HTML — this helps tools like ChatGPT and Perplexity understand and recommend your business." },
  { q: "Do you work with businesses outside Croatia?", a: "Yes. While we focus on the Croatian market, we also build websites for clients across the region and beyond, in Croatian or English." },
];
