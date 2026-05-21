import { useState, useEffect, useRef, useCallback } from "react";
import Nav from "./components/Nav";
import Opening from "./sections/Opening";
import WhyMOA from "./sections/WhyMOA";
import Retail from "./sections/Retail";
import Attractions from "./sections/Attractions";
import Dining from "./sections/Dining";
import Events from "./sections/Events";
import Sponsorship from "./sections/Sponsorship";
import Leasing from "./sections/Leasing";
import Closing from "./sections/Closing";

const SECTIONS = [
  { id: "opening",     label: "Welcome",     short: "HOME" },
  { id: "why",         label: "Why MOA",     short: "WHY" },
  { id: "retail",      label: "Retail",      short: "RETAIL" },
  { id: "attractions", label: "Attractions", short: "ATTRACT" },
  { id: "dining",      label: "Dining",      short: "DINING" },
  { id: "events",      label: "Events",      short: "EVENTS" },
  { id: "sponsorship", label: "Sponsorship", short: "SPONSOR" },
  { id: "leasing",     label: "Leasing",     short: "LEASING" },
  { id: "contact",     label: "Contact",     short: "CONTACT" },
];

export default function App() {
  const [active, setActive] = useState("opening");
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef(null);
  const observersRef = useRef([]);

  // Nav: smooth scroll to section
  const navigateTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    observersRef.current.forEach((o) => o.disconnect());
    observersRef.current = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.45 }
      );
      obs.observe(el);
      observersRef.current.push(obs);
    });

    return () => observersRef.current.forEach((o) => o.disconnect());
  }, []);

  // Track scroll for nav blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Nav
        sections={SECTIONS}
        active={active}
        onNav={navigateTo}
        scrolled={scrolled}
      />

      <main ref={containerRef}>
        <Opening onEnter={() => navigateTo("why")} />
        <WhyMOA />
        <Retail onLeasing={() => navigateTo("leasing")} />
        <Attractions />
        <Dining />
        <Events onBooking={() => navigateTo("contact")} />
        <Sponsorship />
        <Leasing />
        <Closing />
      </main>
    </>
  );
}
