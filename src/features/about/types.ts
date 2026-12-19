export interface AboutContent {
  eyebrow: string;
  /** Title rendered as: lead + green word + tail. */
  titleLead: string;
  titleGreen: string;
  titleTail: string;
  paragraphs: string[];
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}
