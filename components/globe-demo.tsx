"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useLanguage } from "@/lib/i18n";

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});

// Real Croatian cities (same list used in the homepage's "Radimo u svim
// gradovima" section) instead of the demo's invented global sales routes —
// WebliRev builds sites for clients across Croatia, not worldwide.
const CROATIAN_CITIES = {
  zagreb: { lat: 45.815, lng: 15.9819 },
  split: { lat: 43.5081, lng: 16.4402 },
  rijeka: { lat: 45.3271, lng: 14.4422 },
  osijek: { lat: 45.555, lng: 18.6955 },
  zadar: { lat: 44.1194, lng: 15.2314 },
  dubrovnik: { lat: 42.6507, lng: 18.0944 },
  pula: { lat: 44.8666, lng: 13.8496 },
  varazdin: { lat: 46.3044, lng: 16.3378 },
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
    initialPosition: CROATIAN_CITIES.zagreb,
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };
  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];
  const sampleArcs = [
    {
      order: 1,
      startLat: CROATIAN_CITIES.zagreb.lat,
      startLng: CROATIAN_CITIES.zagreb.lng,
      endLat: CROATIAN_CITIES.split.lat,
      endLng: CROATIAN_CITIES.split.lng,
      arcAlt: 0.15,
      color: colors[0 % colors.length],
    },
    {
      order: 1,
      startLat: CROATIAN_CITIES.zagreb.lat,
      startLng: CROATIAN_CITIES.zagreb.lng,
      endLat: CROATIAN_CITIES.rijeka.lat,
      endLng: CROATIAN_CITIES.rijeka.lng,
      arcAlt: 0.1,
      color: colors[1 % colors.length],
    },
    {
      order: 2,
      startLat: CROATIAN_CITIES.zagreb.lat,
      startLng: CROATIAN_CITIES.zagreb.lng,
      endLat: CROATIAN_CITIES.osijek.lat,
      endLng: CROATIAN_CITIES.osijek.lng,
      arcAlt: 0.15,
      color: colors[2 % colors.length],
    },
    {
      order: 2,
      startLat: CROATIAN_CITIES.split.lat,
      startLng: CROATIAN_CITIES.split.lng,
      endLat: CROATIAN_CITIES.zadar.lat,
      endLng: CROATIAN_CITIES.zadar.lng,
      arcAlt: 0.1,
      color: colors[3 % colors.length],
    },
    {
      order: 3,
      startLat: CROATIAN_CITIES.split.lat,
      startLng: CROATIAN_CITIES.split.lng,
      endLat: CROATIAN_CITIES.dubrovnik.lat,
      endLng: CROATIAN_CITIES.dubrovnik.lng,
      arcAlt: 0.15,
      color: colors[4 % colors.length],
    },
    {
      order: 3,
      startLat: CROATIAN_CITIES.rijeka.lat,
      startLng: CROATIAN_CITIES.rijeka.lng,
      endLat: CROATIAN_CITIES.pula.lat,
      endLng: CROATIAN_CITIES.pula.lng,
      arcAlt: 0.1,
      color: colors[5 % colors.length],
    },
    {
      order: 4,
      startLat: CROATIAN_CITIES.zagreb.lat,
      startLng: CROATIAN_CITIES.zagreb.lng,
      endLat: CROATIAN_CITIES.varazdin.lat,
      endLng: CROATIAN_CITIES.varazdin.lng,
      arcAlt: 0.1,
      color: colors[6 % colors.length],
    },
    {
      order: 4,
      startLat: CROATIAN_CITIES.osijek.lat,
      startLng: CROATIAN_CITIES.osijek.lng,
      endLat: CROATIAN_CITIES.dubrovnik.lat,
      endLng: CROATIAN_CITIES.dubrovnik.lng,
      arcAlt: 0.3,
      color: colors[7 % colors.length],
    },
  ];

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
