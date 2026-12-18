import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { useScrollToTop } from '../../hooks/useScrollToTop'
import { useLanguage } from '../../hooks/useLanguage'
import { Loader } from '../common/Loader'
import { ScrollToTop } from '../common/ScrollToTop'
import { Footer } from './Footer'
import { Header } from './Header'

export function MainLayout() {
  const { t } = useLanguage()
  useScrollToTop()

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-primary"
      >
        {t('common.skip')}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
