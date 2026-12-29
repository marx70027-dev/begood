const ALT_BY_LABEL: Record<string, string> = {
  Fasade: "Izrada fasade u Zagrebu — toplinska izolacija i završna žbuka, BeGood",
  Moleraj: "Moleraj u Zagrebu — gletanje i bojanje zidova, BeGood",
  Keramika: "Keramičarski radovi u Zagrebu — postavljanje pločica, BeGood",
};

function withAlt<T extends { label: string }>(items: T[]): (T & { alt: string })[] {
  const counters: Record<string, number> = {};
  return items.map((item) => {
    counters[item.label] = (counters[item.label] ?? 0) + 1;
    return { ...item, alt: `${ALT_BY_LABEL[item.label]} — primjer ${counters[item.label]}` };
  });
}

export const GALLERY = withAlt([
  { src: "/galerija/91168180-9de4-4005-8dda-1377ec6b17d6.jpeg", label: "Moleraj", tall: true },
  { src: "/galerija/e8501d74-b603-431e-800d-c39b99016f4f.jpeg", label: "Moleraj", wide: true },
  { src: "/galerija/9d48078a-c9d0-4932-8daf-322a5b61ed19.jpeg", label: "Moleraj" },
  { src: "/galerija/1d658dbe-9cdc-4369-81ce-4a240c5a9646.jpeg", label: "Keramika" },
  { src: "/galerija/ccdce442-3f18-4c50-9852-cb475eb5bdc2.jpeg", label: "Moleraj" },
  { src: "/galerija/c1cdb7a1-dd85-4c03-a8f0-3ec0f8a13131.jpeg", label: "Keramika" },
  { src: "/galerija/c1cdb7a1-dd85-4c03-a8f0-3ec0f8a13131_1.jpeg", label: "Keramika" },
  { src: "/galerija/ccdce442-3f18-4c50-9852-cb475eb5bdc2_1.jpeg", label: "Moleraj" },
  { src: "/galerija/e8501d74-b603-431e-800d-c39b99016f4f_1.jpeg", label: "Moleraj" },
  { src: "/galerija/n01.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n02.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n03.jpeg", label: "Fasade" },
  { src: "/galerija/n04.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n05.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n06.jpeg", label: "Fasade" },
  { src: "/galerija/n07.jpeg", label: "Fasade" },
  { src: "/galerija/n08.jpeg", label: "Fasade" },
  { src: "/galerija/n09.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n10.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n11.jpeg", label: "Fasade" },
  { src: "/galerija/n12.jpeg", label: "Fasade", tall: true },
  { src: "/galerija/n13.jpeg", label: "Fasade" },
  { src: "/galerija/n14.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n15.jpg", label: "Fasade" },
  { src: "/galerija/n16.jpg", label: "Fasade" },
  { src: "/galerija/n17.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n18.jpg", label: "Fasade" },
  { src: "/galerija/n19.jpg", label: "Fasade" },
  { src: "/galerija/n20.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n21.jpg", label: "Fasade" },
  { src: "/galerija/n22.jpg", label: "Moleraj" },
  { src: "/galerija/n23.jpg", label: "Fasade" },
  { src: "/galerija/n24.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n25.jpg", label: "Fasade" },
  { src: "/galerija/n26.jpg", label: "Fasade" },
  { src: "/galerija/n27.jpg", label: "Fasade" },
  { src: "/galerija/n28.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n29.jpg", label: "Fasade" },
  { src: "/galerija/n30.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n31.jpg", label: "Fasade" },
  { src: "/galerija/n32.jpg", label: "Fasade" },
  { src: "/galerija/n33.jpg", label: "Fasade" },
  { src: "/galerija/n34.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n35.jpg", label: "Fasade" },
  { src: "/galerija/n36.jpg", label: "Fasade" },
  { src: "/galerija/n37.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n38.jpg", label: "Fasade" },
  { src: "/galerija/n39.jpg", label: "Fasade" },
  { src: "/galerija/n40.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n41.jpg", label: "Fasade" },
  { src: "/galerija/n42.jpg", label: "Fasade" },
  { src: "/galerija/n43.jpg", label: "Fasade" },
  { src: "/galerija/n44.jpg", label: "Fasade", tall: true },
  { src: "/galerija/n45.jpg", label: "Fasade" },
]);

export const GALLERY_FILTERS = ["Sve", "Fasade", "Moleraj", "Keramika"] as const;
