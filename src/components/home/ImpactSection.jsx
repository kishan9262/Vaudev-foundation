import { impactStats } from '../../data/impact'
import { useLanguage } from '../../hooks/useLanguage'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function ImpactSection() {
  const { t, tx } = useLanguage()

  return (
    <section className="bg-primary py-16 text-white md:py-24">
      <Container>
        <SectionTitle light eyebrow={t('impact.eyebrow')} title={t('impact.title')} />
        <p className="mt-6 max-w-3xl rounded-2xl bg-white/10 px-4 py-3 text-sm leading-relaxed text-white">{t('impact.note')}</p>
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <div key={stat.id} className="flex flex-col rounded-[1.5rem] bg-white/10 p-5">
              {stat.sample ? (
                <span className="inline-flex w-fit rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-ink">{t('common.sample')}</span>
              ) : null}
              <dd className="order-1 mt-3 text-4xl font-semibold tracking-tight">{stat.value}</dd>
              <dt className="order-2 mt-2 text-sm text-white/80">{tx(stat.label)}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
