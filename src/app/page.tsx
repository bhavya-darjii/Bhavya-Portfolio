"use client";

import { useState, type ReactNode } from "react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { MiddleBackground } from "@/components/MiddleBackground";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/ui/TypewriterText";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Leadership } from "@/components/sections/Leadership";
import { Certificates } from "@/components/sections/Certificates";

function LightPanel({ word, children, echo = false }: {
  word: string;
  children: ReactNode;
  echo?: boolean;
}) {
  return (
    <div className="middle-panel">
      <span className="middle-wordmark" aria-hidden="true">{word}</span>
      {echo && (
        <span className="middle-wordmark middle-wordmark--echo" aria-hidden="true">{word}</span>
      )}
      {children}
    </div>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      <BackgroundEffects />
      <main>
        {/* Hero: pure black background */}
        <Hero loaded={loaded} />

        {/* Light editorial middle: existing content, layout and interactions */}
        <div className="middle-light">
          <LightPanel word="DREAM"><About /></LightPanel>
          <LightPanel word="BUILD"><Experience /></LightPanel>
          <LightPanel word="SHIP" echo><Projects /></LightPanel>
          <LightPanel word="TRUST"><Testimonials /></LightPanel>
          <LightPanel word="CREATE"><Skills /></LightPanel>
          <LightPanel word="LEAD"><Leadership /></LightPanel>
          <LightPanel word="LEARN"><Certificates /></LightPanel>
        </div>

        {/* Preserve the original contact section and its ambient background. */}
        <div className="relative">
          <MiddleBackground />
          <Contact />
        </div>
      </main>

      {/* Footer: pure black, rubber-band overscroll stays black */}
      <Footer />
    </>
  );
}
