type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1 } as const;
export const ArrowUR = ({ className }: P) => (
  <svg className={className} viewBox="0 0 11.8536 11.8536" aria-hidden="true" {...base}><path d="M11.3536 11.5V0.5H0.353553M11.3536 0.5L0.353553 11.5" /></svg>
);
export const ArrowL = ({ className }: P) => (
  <svg className={className} viewBox="0 0 28 28" aria-hidden="true" {...base}><path d="M14 9L9 14L14 19M9 14L19 14" /></svg>
);
export const ArrowR = ({ className }: P) => (
  <svg className={className} viewBox="0 0 28 28" aria-hidden="true" {...base}><path d="M14 19L19 14L14 9M19 14H9" /></svg>
);
