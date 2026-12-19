// Shared button styling so every action button across the app looks and behaves
// the same: consistent size and shape, and a darker shade on hover. Works for
// both <button> and react-router <Link> elements: spread it into className.
//
//   btn()                          -> primary (filled indigo), medium
//   btn({ variant: 'secondary' })  -> white with a hairline border (Save draft, Cancel)
//   btn({ variant: 'danger' })     -> filled red (destructive confirm)
//   btn({ variant: 'dangerSoft' }) -> red outline (Clear all)
//   btn({ size: 'sm' })            -> compact (header)

const base =
  'inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50'

const sizes = {
  md: 'px-5 py-2.5 text-base',
  sm: 'px-3 py-1.5 text-[15px]',
}

// Flat buttons, the kind people know from every web form: a filled indigo
// primary, white secondaries with a hairline border, and a darker shade on
// hover. Red only for destructive actions.
const variants = {
  primary: 'bg-clay-600 text-white hover:bg-clay-700',
  secondary: 'border border-cream-300 bg-white text-ink hover:border-clay-300 hover:bg-clay-50',
  neutral: 'border border-cream-300 bg-white text-ink hover:border-clay-300 hover:bg-clay-50',
  draft: 'border border-cream-300 bg-white text-ink hover:border-clay-300 hover:bg-clay-50',
  success: 'border border-cream-300 bg-white text-ink hover:border-clay-300 hover:bg-clay-50',
  danger: 'bg-rose-600 text-white hover:brightness-90',
  dangerSoft: 'border border-rose-300 bg-white text-rose-600 hover:bg-rose-50',
}

export function btn({ variant = 'primary', size = 'md' } = {}) {
  return `${base} ${sizes[size]} ${variants[variant]}`
}

// Small buttons inside repeatable list fields (TaggedListField,
// CitationsField): a quiet tinted Add, and Remove as a plain icon button.
export const listAddBtn =
  'rounded-lg border border-clay-300 bg-clay-50 px-3 py-1 text-base font-semibold text-clay-700 transition hover:bg-clay-100'
export const listRemoveBtn =
  'shrink-0 rounded-md p-2 text-rose-600 transition hover:bg-rose-50'
