"use client";

import React from "react";
import { WaveNetworkCanvas } from "@/components/landing/WaveNetworkCanvas";
import { NewYearCanvas } from "@/components/landing/NewYearCanvas";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeatureCards } from "@/components/landing/FeatureCards";

export default function Home() {
  return (
    <main
      style={{
        position: "relative",
        backgroundColor: "#05020A",
        overflowX: "hidden",
      }}
    >
      {/* Full-page fixed Three.js Animus background */}
      <WaveNetworkCanvas />

      {/* January 1st only: Three.js Fireworks & Drone Light Show */}
      <NewYearCanvas />

      <div style={{ position: "relative", zIndex: 1 }}>
        <HeroSection />
        <FeatureCards />
      </div>
    </main>
  );
}
