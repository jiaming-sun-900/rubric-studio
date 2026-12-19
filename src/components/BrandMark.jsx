// The app mark: a rubric card, ink outline on paper, its top row checked off
// in sage. Drawn inline so it picks up the palette.
export default function BrandMark({ className = '' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="7" fill="var(--bg)" stroke="var(--fg)" strokeWidth="2" />
      <path d="M9.5 12.8l2.3 2.3 4.4-4.6" stroke="var(--green)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="19" y="11.4" width="8.5" height="2.2" rx="1.1" fill="var(--fg)" />
      <rect x="9.5" y="17.9" width="18" height="2.2" rx="1.1" fill="var(--fg)" opacity="0.45" />
      <rect x="9.5" y="23.9" width="12.5" height="2.2" rx="1.1" fill="var(--fg)" opacity="0.45" />
    </svg>
  )
}
