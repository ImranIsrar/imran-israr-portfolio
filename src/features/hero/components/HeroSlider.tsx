"use client";

import { ArrowButton, Container, Reveal, Section } from "@/shared/components";
import { padIndex } from "@/shared/utils/format";
import type { HeroSlide } from "../types";
import { useHeroSlider } from "../hooks/useHeroSlider";
// Hero content left side par hi theek hai (user preference 2026-12-19) —
// is layout ko single-column wide na karein.

/** Client slider: composes shared Section/ArrowButton around hero slides. */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const slider = useHeroSlider(slides.length);

  return (
    <section className="hero" id="home">
      <div className="hero-watermark">Imran</div>
      <Container className="hero-grid">
        <Reveal>
          {/* Saari slides ek hi jagah stacked hain, active wali fade/slide
              se aati hai — text achanak swap nahi hota, height bhi jump
              nahi karti. */}
          <div className="hero-slides">
            {slides.map((slide, i) => (
              <div
                key={slide.eyebrow}
                className={i === slider.index ? "hero-slide active" : "hero-slide"}
                aria-hidden={i !== slider.index}
              >
                <Section.Eyebrow>{slide.eyebrow}</Section.Eyebrow>
                {i === 0 ? (
                  <h1>
                    <span className="first">{slide.first}</span> {slide.rest}
                  </h1>
                ) : (
                  <p className="hero-title">
                    <span className="first">{slide.first}</span> {slide.rest}
                  </p>
                )}
                <p className="green-bar">{slide.text}</p>
              </div>
            ))}
          </div>
          <p className="availability">
            <i aria-hidden="true" />
            Open to remote roles &amp; freelance projects · Lahore, Pakistan
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <ArrowButton href="#portfolio">View Projects</ArrowButton>
            <ArrowButton href="#contact" style={{ background: "#1A1A1A" }}>
              Contact Me
            </ArrowButton>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>6+</dt>
              <dd>Years of experience</dd>
            </div>
            <div>
              <dt>5</dt>
              <dd>Roles &amp; teams</dd>
            </div>
            <div>
              <dt>25+</dt>
              <dd>Websites shipped</dd>
            </div>
          </dl>
        </Reveal>
      </Container>
      <div className="hero-controls">
        {slides.map((_, i) => (
          <button
            key={i}
            className={i === slider.index ? "active" : undefined}
            onClick={() => slider.goTo(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === slider.index ? "true" : undefined}
          >
            {padIndex(i + 1)}
          </button>
        ))}
      </div>
    </section>
  );
}
