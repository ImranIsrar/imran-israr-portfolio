/** Zero-padded slide number used by carousel controls, e.g. 1 -> "01". */
export function padIndex(n: number): string {
  return String(n).padStart(2, "0");
}
