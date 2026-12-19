import { Container, Section } from "@/shared/components";
import { getExperience } from "../services/getExperience";
import { ExperienceCard } from "./ExperienceCard";
import { SkillGauges } from "./SkillGauges";

/** Experience & Skill section: entry cards composed over the gauges row. */
export async function Experience() {
  const { entries, skills } = await getExperience();
  return (
    <Section id="experience" alt watermark="Resume">
      <Container>
        <Section.Eyebrow>My Journey</Section.Eyebrow>
        <Section.Title>
          Experience <span className="g">&amp; Skill</span>
        </Section.Title>
        <div className="exp-row">
          {entries.map((entry, index) => (
            <ExperienceCard key={`${entry.role}_${index}`} entry={entry} />
          ))}
        </div>
        <SkillGauges skills={skills} />
        <ul className="tools-row" aria-label="More tools I work with">
          {[
            "Redux Toolkit",
            "Zustand",
            "Axios",
            "WordPress",
            "Bootstrap",
            "jQuery",
            "Figma to Code",
            "Git & GitHub",
          ].map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
