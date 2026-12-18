import { cx } from '../../utils/helpers'

export function Note({ children, className = '' }) {
  return (
    <p className={cx('rounded-2xl border border-secondary/50 bg-secondary/15 px-4 py-3 text-sm leading-relaxed text-ink', className)}>
      {children}
    </p>
  )
}
