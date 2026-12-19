/**
 * Shared mint line icon (original inline SVG paths drawn for this project).
 * `tone="light"` renders the white variant used on green cards.
 */
export function MintIcon({
  d,
  tone = "mint",
}: {
  d: string;
  tone?: "mint" | "light";
}) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke={tone === "light" ? "#fff" : "#8FE6B0"}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
