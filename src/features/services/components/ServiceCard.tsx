import { MintIcon } from "@/shared/components";
import { cx } from "@/shared/utils/cx";
import type { ServiceItem } from "../types";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className={cx("svc", service.highlighted && "green")}>
      <MintIcon d={service.iconPath} tone={service.highlighted ? "light" : "mint"} />
      <h3>{service.title}</h3>
      <p>{service.text}</p>
    </article>
  );
}
