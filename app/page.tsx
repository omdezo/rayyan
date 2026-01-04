"use client";


import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroGenZ from "@/components/HeroGenZ";
import { MarqueeSection, ParallaxSection, StepsSection } from "@/components/HomeSections";
import { motion } from "framer-motion";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 selection:bg-primary-100 selection:text-primary-900">
      <Header theme="dark" />

      <HeroGenZ />

      <MarqueeSection />
      <ParallaxSection />
      <StepsSection />

      <Footer />
    </main>
  );
}
