import { lazy, Suspense, useEffect, useState } from "react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = ({ introReady }) => {
  const [loadScene, setLoadScene] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    if (window.requestIdleCallback && window.cancelIdleCallback) {
      const callbackId = window.requestIdleCallback(() => setLoadScene(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(callbackId);
    }

    const timeoutId = window.setTimeout(() => setLoadScene(true), 500);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section className="hero-full-bleed relative flex min-h-screen items-start justify-center overflow-hidden md:items-start md:justify-start" id="home">
      <div className="hero-copy-frame mx-auto w-full max-w-7xl c-space">
        <HeroText />
      </div>
      <ParallaxBackground />
      {loadScene && (
        <Suspense fallback={null}>
          <HeroScene introReady={introReady} />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;
