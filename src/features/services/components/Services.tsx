import { Container, Section } from "@/shared/components";
import { getServices } from "../services/getServices";
import { ServiceCard } from "./ServiceCard";

/** Services section: split header composed with a row of ServiceCards. */
export async function Services() {
  const services = await getServices();
  return (
    <Section id="services" watermark="Services">
      <Container>
        <Section.SplitHead
          eyebrow="What I Do"
          title={
            <>
              Services built around <span className="g">your goals</span>
            </>
          }
          intro="From Figma to production — clean component systems, scalable web apps, and performance-focused frontend engineering." 
        />
        <div className="cards3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
