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
  { src: "/galerija/moleraj-zagreb-01.webp", label: "Moleraj", tall: true },
  { src: "/galerija/moleraj-zagreb-02.webp", label: "Moleraj", wide: true },
  { src: "/galerija/moleraj-zagreb-04.webp", label: "Moleraj" },
  { src: "/galerija/keramika-plocice-zagreb.webp", label: "Keramika" },
  { src: "/galerija/moleraj-zagreb-05.webp", label: "Moleraj" },
  { src: "/galerija/fasada-zagreb-01.webp", label: "Fasade" },
  { src: "/galerija/fasada-zagreb-02.webp", label: "Fasade" },
  { src: "/galerija/moleraj-zagreb-06.webp", label: "Moleraj" },
  { src: "/galerija/moleraj-zagreb-03.webp", label: "Moleraj" },
  { src: "/galerija/n01.webp", label: "Fasade", tall: true },
  { src: "/galerija/n02.webp", label: "Fasade", tall: true },
  { src: "/galerija/n03.webp", label: "Fasade" },
  { src: "/galerija/n04.webp", label: "Fasade", tall: true },
  { src: "/galerija/n05.webp", label: "Fasade", tall: true },
  { src: "/galerija/n06.webp", label: "Fasade" },
  { src: "/galerija/n07.webp", label: "Fasade" },
  { src: "/galerija/n08.webp", label: "Fasade" },
  { src: "/galerija/n09.webp", label: "Fasade", tall: true },
  { src: "/galerija/n10.webp", label: "Fasade", tall: true },
  { src: "/galerija/n11.webp", label: "Fasade" },
  { src: "/galerija/n12.webp", label: "Fasade", tall: true },
  { src: "/galerija/n13.webp", label: "Fasade" },
  { src: "/galerija/n14.webp", label: "Fasade", tall: true },
  { src: "/galerija/n15.webp", label: "Fasade" },
  { src: "/galerija/n16.webp", label: "Fasade" },
  { src: "/galerija/n17.webp", label: "Fasade", tall: true },
  { src: "/galerija/n18.webp", label: "Fasade" },
  { src: "/galerija/n19.webp", label: "Fasade" },
  { src: "/galerija/n20.webp", label: "Fasade", tall: true },
  { src: "/galerija/n21.webp", label: "Fasade" },
  { src: "/galerija/n22.webp", label: "Moleraj" },
  { src: "/galerija/n23.webp", label: "Fasade" },
  { src: "/galerija/n24.webp", label: "Fasade", tall: true },
  { src: "/galerija/n25.webp", label: "Fasade" },
  { src: "/galerija/n26.webp", label: "Fasade" },
  { src: "/galerija/n27.webp", label: "Fasade" },
  { src: "/galerija/n28.webp", label: "Fasade", tall: true },
  { src: "/galerija/n29.webp", label: "Fasade" },
  { src: "/galerija/n30.webp", label: "Fasade", tall: true },
  { src: "/galerija/n31.webp", label: "Fasade" },
  { src: "/galerija/n32.webp", label: "Fasade" },
  { src: "/galerija/n33.webp", label: "Fasade" },
  { src: "/galerija/n34.webp", label: "Fasade", tall: true },
  { src: "/galerija/n35.webp", label: "Fasade" },
  { src: "/galerija/n36.webp", label: "Fasade" },
  { src: "/galerija/n37.webp", label: "Fasade", tall: true },
  { src: "/galerija/n38.webp", label: "Fasade" },
  { src: "/galerija/n39.webp", label: "Fasade" },
  { src: "/galerija/n40.webp", label: "Fasade", tall: true },
  { src: "/galerija/n41.webp", label: "Fasade" },
  { src: "/galerija/n42.webp", label: "Fasade" },
  { src: "/galerija/n43.webp", label: "Fasade" },
  { src: "/galerija/n44.webp", label: "Fasade", tall: true },
  { src: "/galerija/n45.webp", label: "Fasade" },
]);

export const GALLERY_FILTERS = ["Sve", "Fasade", "Moleraj", "Keramika"] as const;
