import type { ReactNode } from "react";
import { cx } from "@/shared/utils/cx";

/** Shared layout primitive: the centered ~1200px content column. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("container", className)}>{children}</div>;
}
