import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { donationContent, donationDetails } from '../data/donation'
import { images } from '../utils/images'
import { isConfigured } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { Icon } from '../components/common/Icon'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'
import { RazorpayDonate } from '../components/donate/RazorpayDonate'

const bankFields = [
  ['accountHolder', 'donatePage.fields.accountHolder'],
  ['bankName', 'donatePage.fields.bankName'],
  ['accountNumber', 'donatePage.fields.accountNumber'],
  ['ifsc', 'donatePage.fields.ifsc'],
  ['branch', 'donatePage.fields.branch'],
]

export default function Donate() {
  const { t, tx, txList } = useLanguage()
  const [notice, setNotice] = useState('')

  usePageMeta({
    title: t('meta.donateTitle'),
    description: t('meta.donateDescription'),
    path: '/donate',
  })

  async function copyValue(value, success) {
    try {
      await navigator.clipboard.writeText(value.trim())
      setNotice(success)
      window.setTimeout(() => setNotice(''), 2000)
    } catch {
      setNotice('failed')
    }
  }

  const noticeText = {
    upi: t('donatePage.copied'),
    account: t('donatePage.accountCopied'),
    failed: t('donatePage.copyFailed'),
  }[notice]

  return (
    <>
      <PageHero title={t('donatePage.heroTitle')} text={t('donatePage.heroText')} image={images.unity} imageAlt={t('hero.imageAlt')} />
      <section className="py-16 md:py-20">
        <Container className="space-y-12">
          <Note>{t('donatePage.notice')}</Note>

          <RazorpayDonate />

          <article>
            <h2 className="text-3xl font-semibold">{t('donatePage.whyTitle')}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{tx(donationContent.why)}</p>
          </article>

          <article>
            <h2 className="text-3xl font-semibold">{t('donatePage.howTitle')}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{tx(donationContent.how)}</p>
            <h2 className="mt-10 text-3xl font-semibold">{t('donatePage.categoriesTitle')}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {donationContent.categories.map((category) => (
                <article key={category.id} className="rounded-[1.5rem] border border-line p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-light text-primary">
                    <Icon name={category.icon} />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{tx(category.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tx(category.text)}</p>
                </article>
              ))}
            </div>
          </article>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[1.75rem] bg-surface p-6">
              <h2 className="text-2xl font-semibold">{t('donatePage.bankTitle')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t('donatePage.bankNote')}</p>
              <dl className="mt-5 grid gap-3">
                {bankFields.map(([key, label]) => {
                  const value = donationDetails[key]
                  const ready = isConfigured(value)
                  return (
                    <div key={key} className="rounded-2xl bg-white px-4 py-3">
                      <dt className="text-sm text-muted">{t(label)}</dt>
                      <dd className={`mt-1 break-all font-semibold ${ready ? 'text-ink' : 'font-medium text-muted'}`}>
                        {ready ? value : t('common.toBeUpdated')}
                      </dd>
                      {key === 'accountNumber' && ready ? (
                        <button type="button" className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-primary" onClick={() => copyValue(value, 'account')}>
                          <Copy size={16} aria-hidden="true" />
                          {t('donatePage.copyAccount')}
                        </button>
                      ) : null}
                    </div>
                  )
                })}
              </dl>
            </article>

            <article className="rounded-[1.75rem] bg-primary-light p-6">
              <h2 className="text-2xl font-semibold">{t('donatePage.upiTitle')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t('donatePage.upiNote')}</p>
              <div className="mt-5 rounded-2xl bg-white px-4 py-4">
                <p className="text-sm text-muted">{t('donatePage.fields.upiId')}</p>
                <p className={`mt-1 break-all text-lg font-semibold ${isConfigured(donationDetails.upiId) ? 'text-ink' : 'font-medium text-muted'}`}>
                  {isConfigured(donationDetails.upiId) ? donationDetails.upiId : t('common.toBeUpdated')}
                </p>
                {isConfigured(donationDetails.upiId) ? (
                  <button type="button" className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white" onClick={() => copyValue(donationDetails.upiId, 'upi')}>
                    {notice === 'upi' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {notice === 'upi' ? t('donatePage.copied') : t('donatePage.copyUpi')}
                  </button>
                ) : null}
              </div>
            </article>
          </div>

          {noticeText ? <p role="status" className="text-sm font-semibold text-primary">{noticeText}</p> : null}

          <article>
            <h2 className="text-3xl font-semibold">{t('donatePage.instructionsTitle')}</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
              {txList(donationContent.instructions).map((step) => <li key={step}>{step}</li>)}
            </ol>
          </article>

          <article className="rounded-[1.75rem] border border-line p-6">
            <h2 className="text-2xl font-semibold">{t('donatePage.contactTitle')}</h2>
            <p className="mt-3 max-w-2xl text-muted">{t('donatePage.contactText')}</p>
            <Button to="/contact" className="mt-6">{t('donatePage.contactCta')}</Button>
          </article>
        </Container>
      </section>
    </>
  )
}
