"use client";

export function FallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="stage-void fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <div className="hairline-grid absolute inset-0 opacity-65" />
      <div className="stage-vignette absolute inset-0" />
    </div>
  );
}
