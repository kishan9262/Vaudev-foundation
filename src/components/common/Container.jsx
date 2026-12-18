import { cx } from '../../utils/helpers'

export function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={cx('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>{children}</Tag>
}
