export default function PaperBranch({ className }: { className: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 100 32" fill="none">
    <path d="M2 10 27 11 48 15 70 16 99 24 99 29 69 20 47 19 25 13Z" fill="var(--twig-dark)" />
    <path d="M2 10 27 11 49 15 71 16 99 24 71 18 48 17 25 12Z" fill="var(--twig-light)" />
    <path d="m57 17 7-8 9-6-7 8-5 7Z" fill="var(--twig-light)" />
    <path d="m66 10 5-8 10-1-5 6Z" fill="var(--twig-leaf)" />
    <path d="m66 10 15-9-6 8Z" fill="var(--twig-shadow)" />
  </svg>;
}
