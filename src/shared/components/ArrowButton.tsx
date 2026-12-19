import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/shared/utils/cx";

/**
 * Shared CTA primitive: green rectangle with a small white square at the
 * right edge holding an arrow/glyph — the template's signature button.
 * Renders an <a> when `href` is given, otherwise a <button> (e.g. submit).
 */
export function ArrowButton({
  children,
  href,
  arrow = "→",
  dark = false,
  type,
  style,
}: {
  children: ReactNode;
  href?: string;
  arrow?: string;
  dark?: boolean;
  type?: "submit" | "button";
  style?: CSSProperties;
}) {
  const className = cx("btn", dark && "dark-btn");
  const inner = (
    <>
      <span className="lbl">{children}</span>
      {/* <span className="arr">{arrow}</span> */}
    </>
  );
  if (href) {
    return (
      <a className={className} href={href} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <button className={className} type={type ?? "button"} style={style}>
      {inner}
    </button>
  );
}
