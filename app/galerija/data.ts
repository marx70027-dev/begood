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
  { src: "/galerija/moleraj-zagreb-01.jpeg", label: "Moleraj", tall: true },
  { src: "/galerija/moleraj-zagreb-02.jpeg", label: "Moleraj", wide: true },
  { src: "/galerija/moleraj-zagreb-04.jpeg", label: "Moleraj" },
  { src: "/galerija/keramika-plocice-zagreb.jpeg", label: "Keramika" },
  { src: "/galerija/moleraj-zagreb-05.jpeg", label: "Moleraj" },
  { src: "/galerija/fasada-zagreb-01.jpeg", label: "Fasade" },
  { src: "/galerija/fasada-zagreb-02.jpeg", label: "Fasade" },
  { src: "/galerija/moleraj-zagreb-06.jpeg", label: "Moleraj" },
  { src: "/galerija/moleraj-zagreb-03.jpeg", label: "Moleraj" },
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
