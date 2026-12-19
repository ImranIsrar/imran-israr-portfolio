import { Container, Reveal } from "@/shared/components";
import { contact, whatsappHref } from "@/shared/config/contact";
import type { NavLink } from "../types";
import { Logo } from "./LogoMark";

/**
 * Footer + contact section (#contact).
 * Contact actions src/shared/config/contact.ts se aate hain — jo detail
 * set hai wohi button dikhta hai. TODO: email / LinkedIn / GitHub wahan
 * bharein, buttons khud aa jayenge.
 */
export function SiteFooter({ links }: { links: NavLink[] }) {
  const whatsapp = whatsappHref();
  return (
    <footer id="contact">
      <Reveal>
      <Container>
        <Logo centered />
        <h2 className="h2">
          Let&apos;s build something <span className="g">great</span>
        </h2>
        <p className="lead" style={{ margin: "0 auto" }}>
          Senior Frontend Developer in Lahore, Pakistan — open to remote
          roles and freelance projects. Tell me about your product and
          I&apos;ll reply with next steps.
        </p>
        <div className="contact-actions">
          {whatsapp ? (
            <a className="contact-btn primary" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          ) : null}
          {contact.email ? (
            <a className="contact-btn" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          ) : null}
          {contact.linkedin ? (
            <a className="contact-btn" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          ) : null}
          {contact.github ? (
            <a className="contact-btn" href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          ) : null}
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="copyright">
          © 2026 <b>Imran Israr</b>. All rights reserved.
        </p>
      </Container>
      </Reveal>
    </footer>
  );
}
