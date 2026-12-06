import { lazy, Suspense, useEffect, useState } from "react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = () => {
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
    <section className="flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start c-space" id="home">
      <HeroText />
      <ParallaxBackground />
      {loadScene && (
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;
