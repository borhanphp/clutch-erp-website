import { DemoCTA } from "@/components/DemoCTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Integrations } from "@/components/Integrations";
import { Modules } from "@/components/Modules";
import { Navbar } from "@/components/Navbar";
import { Platform } from "@/components/Platform";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Modules />
        <Platform />
        <Integrations />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <DemoCTA />
      </main>
      <Footer />
    </>
  );
}
