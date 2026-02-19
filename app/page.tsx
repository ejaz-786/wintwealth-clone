"use client";

import Header from "@/components/Header";
import HeroStability from "@/components/HeroStability";
import HeroDiversify from "@/components/HeroDiversify";
import HeroBonds from "@/components/HeroBonds";
import HeroSellAnytime from "@/components/HeroSellAnytime";
import BondOfferings from "@/components/BondOfferings";
import FAQs from "@/components/FAQs";
import BackedBy from "@/components/BackedBy";
import ZeroDefaults from "@/components/ZeroDefaults";
import AppRatings from "@/components/AppRatings";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen ">
      <Header />
      <HeroBonds />
      <BondOfferings />
      <HeroSellAnytime />
      <ZeroDefaults />
      <BackedBy />
      <AppRatings />
      <HeroStability />
      <FAQs />
      <HeroDiversify />
      <Footer />
    </main>
  );
}
