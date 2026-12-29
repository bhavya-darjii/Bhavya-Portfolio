"use client";

import { useState } from "react";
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

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      <BackgroundEffects />
      <main>
        {/* Hero: pure black background */}
        <Hero loaded={loaded} />

        {/* One continuous monogram background from About through Contact. */}
        <div className="middle-monogram">
          <MiddleBackground />
          <About />
          <Experience />
          <Projects />
          <Testimonials />
          <Skills />
          <Leadership />
          <Certificates />
          <Contact />
        </div>
      </main>

      {/* Footer: pure black, rubber-band overscroll stays black */}
      <Footer />
    </>
  );
}
