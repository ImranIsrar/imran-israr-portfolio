import { ArrowButton, Container, Section } from "@/shared/components";
import { getAbout } from "../services/getAbout";
import { WorkspaceArt } from "./WorkspaceArt";

/** About section, composed from shared Section primitives + feature art. */
export async function About() {
  const about = await getAbout();
  return (
    <Section id="about" watermark="About">
      <Container className="about-grid">
        <div className="about-visual">
          <div className="dot-pattern about-dots" />
          <WorkspaceArt />
        </div>
        <div>
          <Section.Eyebrow>{about.eyebrow}</Section.Eyebrow>
          <Section.Title>
            {about.titleLead} <span className="g">{about.titleGreen}</span> {about.titleTail}
          </Section.Title>
          {about.paragraphs.map((p) => (
            <p className="lead" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
          <ul className="chips" aria-label="Highlights">
            {about.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div style={{ marginTop: 28 }}>
            <ArrowButton href={about.ctaHref} arrow="↓">
              {about.ctaLabel}
            </ArrowButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
