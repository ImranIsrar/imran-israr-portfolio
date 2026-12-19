/** Shared prev/next square arrow controls used by carousels. */
export function ArrowControls({
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
}: {
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
}) {
  return (
    <div className="arrows">
      <button aria-label={prevLabel} onClick={onPrev}>
        ←
      </button>
      <button aria-label={nextLabel} onClick={onNext}>
        →
      </button>
    </div>
  );
}
