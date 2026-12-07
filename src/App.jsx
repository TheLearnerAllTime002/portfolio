import { useEffect, useState } from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import GitHubProjects from "./sections/GitHubProjects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import Footer from './sections/Footer';
import WaterFillPreloader from "./components/WaterFillPreloader";
import CommandPalette from "./components/CommandPalette";

const App = () => {
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [isIntroRevealing, setIsIntroRevealing] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("portfolio-intro-active", isIntroActive);
    return () => document.documentElement.classList.remove("portfolio-intro-active");
  }, [isIntroActive]);

  useEffect(() => {
    const root = document.documentElement;
    const revealItems = document.querySelectorAll(".scroll-reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    root.classList.add("scroll-reveal-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          if (node.matches(".scroll-reveal")) observer.observe(node);
          node.querySelectorAll(".scroll-reveal").forEach((item) => observer.observe(item));
        });
      });
    });

    revealItems.forEach((item) => observer.observe(item));
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      root.classList.remove("scroll-reveal-ready");
    };
  }, []);

  return (
    <>
      {isIntroActive && (
        <WaterFillPreloader
          onFadeStart={() => setIsIntroRevealing(true)}
          onComplete={() => setIsIntroActive(false)}
        />
      )}
      <div className={`container mx-auto max-w-7xl portfolio-content ${isIntroRevealing ? "portfolio-content-ready" : "portfolio-content-loading"}`}>
      <Navbar />
      <Hero introReady={isIntroRevealing} />
      <About />
      <Projects />
      <GitHubProjects />
      <Experiences />
      <Testimonial />
      <Certificates />
      <Contact />
      <Footer/>
      </div>
      {!isIntroActive && <CommandPalette />}
    </>
  );
};

export default App;
