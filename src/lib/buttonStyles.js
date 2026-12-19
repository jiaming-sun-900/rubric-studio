// Shared button styling so every action button across the app looks and behaves
// the same: consistent size + shape, and clear hover feedback (the button lifts
// slightly, its shadow grows, and the background darkens). Works for both
// <button> and react-router <Link> elements — just spread it into className.
//
//   btn()                          → primary (indigo), medium
//   btn({ variant: 'secondary' })  → outlined (Save draft, Cancel, Sign out)
//   btn({ variant: 'success' })    → green (Export CSV)
//   btn({ variant: 'danger' })     → red (destructive confirm)
//   btn({ size: 'sm' })            → compact (header / dense areas)

const base =
  'inline-flex items-center justify-center rounded-xl border-2 border-ink font-semibold whitespace-nowrap shadow-[4px_4px_0_var(--fg)] transition duration-75 ease-out hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--fg)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[0_0_0_var(--fg)] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_var(--fg)]'

const sizes = {
  md: 'px-6 py-2.5 text-lg',
  sm: 'px-2.5 py-0.5 text-base sm:px-3 sm:py-1',
}

// Ivory & Ink retro buttons: an ink outline and a hard shadow the button
// presses into. One solid ink button per page (primary: Submit); the rest are
// paper. Signal colors appear only where the action is about that state.
const variants = {
  primary: 'bg-ink text-white',
  secondary: 'bg-white text-ink',
  neutral: 'bg-white text-ink',
  draft: 'bg-white text-ink',
  success: 'bg-white text-ink',
  danger: 'bg-rose-600 text-white',
  dangerSoft: 'bg-white text-rose-600',
}

export function btn({ variant = 'primary', size = 'md' } = {}) {
  return `${base} ${sizes[size]} ${variants[variant]}`
}

// Small buttons inside repeatable list fields (TaggedListField,
// CitationsField): a quiet tinted Add, and Remove as a plain icon button.
export const listAddBtn =
  'rounded-lg border border-clay-300 bg-clay-50 px-3 py-1 text-base font-semibold text-ink transition hover:bg-clay-100'
export const listRemoveBtn =
  'shrink-0 rounded-md p-2 text-rose-600 transition hover:bg-rose-50'
