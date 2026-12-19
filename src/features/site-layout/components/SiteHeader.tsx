"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Container } from "@/shared/components";
import { cx } from "@/shared/utils/cx";
import type { NavLink } from "../types";
import { Logo } from "./LogoMark";

/**
 * Sticky site header: logo, uppercase nav, mobile menu, scrollspy.
 *
 * Active link ki underline ek alag indicator hai jo scroll/click/hover
 * par ek link se doosre link tak translate (slide) hoti hai, achanak
 * change nahi hoti.
 */
export function SiteHeader({ links }: { links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(links[0]?.href);
  const [hoverHref, setHoverHref] = useState<string | null>(null);
  const [underline, setUnderline] = useState({ x: 0, width: 0, visible: false });
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      // Section tab active ho jab woh header ke neeche wale hisse mein aaye.
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  // Underline ko target link (hover wala, warna active) ke neeche
  // translate karein; CSS transition is movement ko slide banati hai.
  useLayoutEffect(() => {
    const measure = () => {
      const target = linkRefs.current.get(hoverHref ?? activeHref ?? "");
      if (!target) return;
      setUnderline({
        x: target.offsetLeft,
        width: target.offsetWidth,
        visible: true,
      });
    };
    measure();
    // Font load hone par link widths badal sakti hain, dobara measure karein.
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeHref, hoverHref]);

  return (
    <header className={cx("header", scrolled && "scrolled")}>
      <Container className="nav">
        <Logo />
        <button
          type="button"
          className="hamburger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={cx("navlinks", open && "open")}
          onMouseLeave={() => setHoverHref(null)}
        >
          {links.map((link) => (
            <a
              key={link.href}
              ref={(el) => {
                if (el) linkRefs.current.set(link.href, el);
                else linkRefs.current.delete(link.href);
              }}
              href={link.href}
              className={link.href === activeHref ? "active" : undefined}
              aria-current={link.href === activeHref ? "true" : undefined}
              onMouseEnter={() => setHoverHref(link.href)}
              onClick={() => {
                setActiveHref(link.href);
                setOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
          <span
            className="nav-underline"
            aria-hidden="true"
            style={{
              transform: `translateX(${underline.x}px)`,
              width: underline.width,
              opacity: underline.visible ? 1 : 0,
            }}
          />
        </nav>
      </Container>
    </header>
  );
}
