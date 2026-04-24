import { useState, useEffect } from "react";
import { Link } from "wouter";

const slides = [
  {
    bg: "linear-gradient(135deg, #0199ef 0%, #005fa3 100%)",
    title: "Master the Cloud with WirfonCloud",
    text: "Hands-on training programs designed to launch and advance your cloud career.",
    cta: { href: "/academy", label: "Explore Academy" },
  },
  {
    bg: "linear-gradient(135deg, #005fa3 0%, #003d6b 100%)",
    title: "Your Trusted Cloud Consulting Partner",
    text: "From infrastructure design to security and cost optimization — we guide your cloud journey.",
    cta: { href: "/consultancy", label: "Our Services" },
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={"hero-slide" + (i === index ? " active" : "")}
            style={{ background: slide.bg }}
          >
            <div className="container hero-content">
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
              <Link href={slide.cta.href} className="btn btn-light">
                {slide.cta.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={"dot" + (i === index ? " active" : "")}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
