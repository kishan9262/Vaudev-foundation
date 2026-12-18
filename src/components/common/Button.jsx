import { Link } from 'react-router-dom'
import { cx } from '../../utils/helpers'

const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold no-underline transition cursor-pointer'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'bg-secondary text-ink hover:bg-secondary-dark',
  outline: 'border border-primary bg-white text-primary hover:bg-primary-light',
  light: 'border border-white/80 bg-white/10 text-white hover:bg-white hover:text-primary',
}

export function Button({ to, href, variant = 'primary', className = '', children, disabled = false, ...props }) {
  const classes = cx(base, variants[variant], disabled && 'pointer-events-none opacity-60', className)

  if (to) {
    return (
      <Link to={to} className={classes} aria-disabled={disabled || undefined} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:\/\//i.test(href)
    return (
      <a
        href={disabled ? undefined : href}
        className={classes}
        aria-disabled={disabled || undefined}
        {...(external && !disabled ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={props.type ?? 'button'} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
