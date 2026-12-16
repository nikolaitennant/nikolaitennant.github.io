import type { BranchShape } from "./flightChoices";

export default function PaperBranch({ className, shape }: { className: string; shape: BranchShape }) {
  return <svg className={className} data-branch={shape} aria-hidden="true" viewBox="0 0 97 36" preserveAspectRatio="none" fill="none">
    {shape === "sprig" && <>
      <path d="M2 10 27 11 48 15 70 16 99 24 99 29 69 20 47 19 25 13Z" fill="var(--twig-dark)" />
      <path d="M2 10 27 11 49 15 71 16 99 24 71 18 48 17 25 12Z" fill="var(--twig-light)" />
      <path d="m57 17 7-8 9-6-7 8-5 7Z" fill="var(--twig-light)" />
      <path d="m66 10 5-8 10-1-5 6Z" fill="var(--twig-leaf)" />
      <path d="m66 10 15-9-6 8Z" fill="var(--twig-shadow)" />
    </>}
    {shape === "fork" && <>
      <path d="m1 12 27-2 21 4 19 9 28 5 3 6-31-7-21-9-20-5Z" fill="var(--twig-dark)" />
      <path d="m1 12 27-2 21 4 19 9 28 5-27-2-22-9-20-5Z" fill="var(--twig-light)" />
      <path d="m47 16 10-10 15-5-13 7-8 10Zm22 8 8-10 11-4-10 7-5 9Z" fill="var(--twig-dark)" />
      <path d="m56 8 1-7 2 5-1 3Zm21 7-1-7 3 5Z" fill="var(--twig-light)" />
    </>}
    {shape === "willow" && <>
      <path d="m1 12 23-2 24 1 21 4 29 10-2 4-28-11-22-4-22-2Z" fill="var(--twig-dark)" />
      <path d="m1 12 23-2 24 1 21 4 29 10-30-8-23-4-21-2Z" fill="var(--twig-light)" />
      <g className="pip-willow-leaves">
        <path d="m43 12 7 4 8 15-8-5-5-9Zm14 1 9 1 11 17-10-7Zm10 3 9 1 13 15-12-7Z" fill="var(--twig-leaf)" />
        <path d="m43 12 15 19-8-5Zm14 1 20 18-10-7Zm10 3 22 16-12-7Z" fill="var(--twig-shadow)" />
      </g>
    </>}
  </svg>;
}
