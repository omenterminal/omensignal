import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TerminalPreview from "@/components/TerminalPreview";
import WhatOmenDoes from "@/components/WhatOmenDoes";
import HowItWorks from "@/components/HowItWorks";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TerminalPreview />
        <WhatOmenDoes />
        <HowItWorks />
        <EarlyAccessForm />
      </main>
      <Footer />
    </>
  );
}
