"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useLanguage } from "@/lib/i18n";

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});

// WebliRev is based in Zagreb but works with clients worldwide — arcs
// radiate from the real HQ out to major cities on every continent,
// illustrating reach rather than claiming specific real client locations.
const ZAGREB = { lat: 45.815, lng: 15.9819 };
const WORLD_CITIES = {
  zagreb: ZAGREB,
  london: { lat: 51.5072, lng: -0.1276 },
  newYork: { lat: 40.7128, lng: -74.006 },
  saoPaulo: { lat: -23.5505, lng: -46.6333 },
  dubai: { lat: 25.2048, lng: 55.2708 },
  tokyo: { lat: 35.6762, lng: 139.6503 },
  sydney: { lat: -33.8688, lng: 151.2093 },
  capeTown: { lat: -33.9249, lng: 18.4241 },
  toronto: { lat: 43.6532, lng: -79.3832 },
};

export default function GlobeDemo() {
  const { t } = useLanguage();

  const globeConfig = {
    pointSize: 4,
    globeColor: "#062056",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: "#062056",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.7)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: ZAGREB,
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };
  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];
  const destinations = [
    { city: WORLD_CITIES.london, arcAlt: 0.15 },
    { city: WORLD_CITIES.newYork, arcAlt: 0.3 },
    { city: WORLD_CITIES.saoPaulo, arcAlt: 0.35 },
    { city: WORLD_CITIES.dubai, arcAlt: 0.2 },
    { city: WORLD_CITIES.tokyo, arcAlt: 0.3 },
    { city: WORLD_CITIES.sydney, arcAlt: 0.4 },
    { city: WORLD_CITIES.capeTown, arcAlt: 0.25 },
    { city: WORLD_CITIES.toronto, arcAlt: 0.3 },
  ];
  const sampleArcs = destinations.map((d, i) => ({
    order: i + 1,
    startLat: ZAGREB.lat,
    startLng: ZAGREB.lng,
    endLat: d.city.lat,
    endLng: d.city.lng,
    arcAlt: d.arcAlt,
    color: colors[i % colors.length],
  }));

  return (
    <div className="flex flex-row items-center justify-center py-20 h-screen md:h-auto dark:bg-black bg-white relative w-full">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-full md:h-[46rem] px-4">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
          }}
          className="div mb-10 md:mb-16"
        >
          <h2 className="text-center text-xl md:text-4xl font-bold text-black dark:text-white">
            {t.globeTitle}
          </h2>
          <p className="text-center text-base md:text-lg font-normal text-neutral-700 dark:text-neutral-200 max-w-md mt-2 mx-auto">
            {t.globeSubtitle}
          </p>
        </motion.div>
        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent dark:to-black to-white z-40" />
        <div className="absolute w-full -bottom-20 h-72 md:h-[38rem] z-10">
          <World data={sampleArcs} globeConfig={globeConfig} />
        </div>
      </div>
    </div>
  );
}
