import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import CareerHighlights from "@/components/home/CareerHighlights";
import FeaturedWriting from "@/components/home/FeaturedWriting";
import WhatIDo from "@/components/home/WhatIDo";
import ProofBar from "@/components/home/ProofBar";
import SocialProof from "@/components/home/SocialProof";
import BuildingNow from "@/components/home/BuildingNow";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Eitan Gorodetsky — AI-native marketing operator" },
  description:
    "I build websites and the AI systems that run them, and I show how with the real numbers. 15 years in iGaming, tech and digital.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <CareerHighlights />
      <BuildingNow />
      <WhatIDo />
      <FeaturedWriting />
      <ProofBar />
      <SocialProof />
    </>
  );
}
