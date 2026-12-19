import { Container, Section } from "@/shared/components";
import { getProjects } from "../services/getProjects";
import { PortfolioCarousel } from "./PortfolioCarousel";

/** Portfolio section shell: fetches projects, renders the carousel. */
export async function Portfolio() {
  const projects = await getProjects();
  return (
    <Section id="portfolio" alt watermark="Projects">
      <Container>
        <PortfolioCarousel projects={projects} />
      </Container>
    </Section>
  );
}