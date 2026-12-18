import { Compass, Eye } from 'lucide-react'
import { aboutContent } from '../../data/about'
import { useLanguage } from '../../hooks/useLanguage'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function MissionVisionSection() {
  const { t, tx } = useLanguage()

  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <SectionTitle eyebrow={t('mission.eyebrow')} title={t('mission.title')} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-[2rem] bg-primary-light p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
              <Compass size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold">{t('mission.missionTitle')}</h3>
            <p className="mt-3 leading-relaxed text-muted">{tx(aboutContent.mission)}</p>
          </article>
          <article className="rounded-[2rem] bg-secondary/15 p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-ink">
              <Eye size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold">{t('mission.visionTitle')}</h3>
            <p className="mt-3 leading-relaxed text-muted">{tx(aboutContent.vision)}</p>
          </article>
        </div>
      </Container>
    </section>
  )
}
