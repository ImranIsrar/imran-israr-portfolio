import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/shared/utils/cx";
import { Reveal } from "./Reveal";

/**
 * Shared compound component for page sections.
 *
 * Composition usage:
 *   <Section id="about" watermark="About">
 *     <Section.Eyebrow>About Me</Section.Eyebrow>
 *     <Section.Title>Designer by eye, <span className="g">developer</span> by hand</Section.Title>
 *     ...
 *   </Section>
 *
 * `Section` renders the section shell (padding, background variant,
 * outline watermark word); Eyebrow / Title are its subcomponents so every
 * feature gets identical section typography without repeating markup.
 */
export function Section({
  id,
  alt = false,
  watermark,
  style,
  children,
}: {
  id?: string;
  alt?: boolean;
  watermark?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section className={cx("section", alt && "alt")} id={id} style={style}>
      {watermark ? <div className="watermark">{watermark}</div> : null}
      {/* Har section scroll par neeche se upar animate ho kar aata hai. */}
      <Reveal>{children}</Reveal>
    </section>
  );
}

function Eyebrow({
  children,
  center = false,
}: {
  children: ReactNode;
  center?: boolean;
}) {
  return <span className={cx("eyebrow", center && "center")}>{children}</span>;
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="h2">{children}</h2>;
}

/** Two-column section header: title block left, intro paragraph right. */
function SplitHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <div className="split-head">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Title>{title}</Title>
      </div>
      <p className="intro">{intro}</p>
    </div>
  );
}

Section.Eyebrow = Eyebrow;
Section.Title = Title;
Section.SplitHead = SplitHead;
