import { iconMap } from '../../utils/icons'

export function Icon({ name, size = 22, className = '' }) {
  const Component = iconMap[name]
  if (!Component) return null
  return <Component size={size} className={className} aria-hidden="true" />
}
