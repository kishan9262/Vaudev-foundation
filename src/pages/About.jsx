import { aboutContent } from '../data/about'
import { images } from '../utils/images'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { Icon } from '../components/common/Icon'
import { PageHero } from '../components/common/PageHero'

export default function About() {
  const { t, tx, txList } = useLanguage()
  usePageMeta({
    title: t('meta.aboutTitle'),
    description: t('meta.aboutDescription'),
    path: '/about',
  })

  return (
    <>
      <PageHero title={t('about.heroTitle')} text={t('about.heroText')} image={images.unity} imageAlt={tx(aboutContent.homeImageAlt)} />
      <section className="py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-10">
            <article>
              <h2 className="text-3xl font-semibold">{t('about.introTitle')}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {txList(aboutContent.introduction).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
            <article>
              <h2 className="text-3xl font-semibold">{t('about.whoTitle')}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {txList(aboutContent.who).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
            <article>
              <h2 className="text-3xl font-semibold">{t('about.storyTitle')}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {txList(aboutContent.story).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <article className="rounded-[1.75rem] bg-primary-light p-6">
              <h2 className="text-2xl font-semibold">{t('about.missionTitle')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{tx(aboutContent.mission)}</p>
            </article>
            <article className="rounded-[1.75rem] bg-secondary/15 p-6">
              <h2 className="text-2xl font-semibold">{t('about.visionTitle')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{tx(aboutContent.vision)}</p>
            </article>
          </aside>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20">
        <Container>
          <h2 className="text-3xl font-semibold">{t('about.valuesTitle')}</h2>
          <p className="mt-3 max-w-2xl text-muted">{t('about.valuesText')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.values.map((value) => (
              <article key={value.id} className="rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-ink/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-light text-primary">
                  <Icon name={value.icon} />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{tx(value.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tx(value.text)}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-3xl font-semibold">{t('about.approachTitle')}</h2>
          <p className="mt-3 max-w-2xl text-muted">{t('about.approachText')}</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {aboutContent.approach.map((step, index) => (
              <li key={step.id} className="flex gap-4 rounded-[1.5rem] border border-line p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary font-semibold text-white">{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{tx(step.title)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{tx(step.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="rounded-[2rem] bg-primary px-6 py-10 text-white md:px-10">
            <h2 className="text-3xl font-semibold">{t('about.ctaTitle')}</h2>
            <p className="mt-3 max-w-2xl text-white/85">{t('about.ctaText')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/activities" variant="secondary">{t('about.activitiesCta')}</Button>
              <Button to="/donate" variant="light">{t('about.donateCta')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
