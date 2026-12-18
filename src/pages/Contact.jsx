import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { contactDetails } from '../data/contact'
import { images } from '../utils/images'
import { isConfigured, isValidEmail, isValidPhone } from '../utils/helpers'
import { useLanguage } from '../hooks/useLanguage'
import { usePageMeta } from '../hooks/usePageMeta'
import { Button } from '../components/common/Button'
import { ContactFacts } from '../components/common/ContactFacts'
import { Container } from '../components/common/Container'
import { Note } from '../components/common/Note'
import { PageHero } from '../components/common/PageHero'
import { SocialLinks } from '../components/common/SocialLinks'

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }
const fieldClass = 'w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label} <span aria-hidden="true" className="text-danger">*</span>
      </label>
      {children}
      {error ? <p id={`${id}-error`} className="mt-2 text-sm text-danger">{error}</p> : null}
    </div>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const emailReady = isConfigured(contactDetails.email)

  usePageMeta({
    title: t('meta.contactTitle'),
    description: t('meta.contactDescription'),
    path: '/contact',
  })

  function validate(values) {
    const next = {}
    if (values.name.trim().length < 2) next.name = t('contactPage.errors.name')
    if (!isValidEmail(values.email)) next.email = t('contactPage.errors.email')
    if (!isValidPhone(values.phone)) next.phone = t('contactPage.errors.phone')
    if (values.subject.trim().length < 2) next.subject = t('contactPage.errors.subject')
    if (values.message.trim().length < 10) next.message = t('contactPage.errors.message')
    return next
  }

  const errors = submitted ? validate(form) : {}

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setStatus('')
    setCopied(false)
  }

  function messageBody() {
    return [
      `${t('contactPage.name')}: ${form.name.trim()}`,
      `${t('contactPage.email')}: ${form.email.trim()}`,
      `${t('contactPage.phone')}: ${form.phone.trim()}`,
      '',
      form.message.trim(),
    ].join('\n')
  }

  function openMailto(event) {
    event.preventDefault()
    setSubmitted(true)
    if (Object.keys(validate(form)).length) return
    if (!emailReady) {
      setStatus('missing')
      return
    }
    const href = `mailto:${contactDetails.email.trim()}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(messageBody())}`
    window.location.href = href
    setStatus('mailto')
  }

  async function copyMessage() {
    setSubmitted(true)
    if (Object.keys(validate(form)).length) return
    try {
      await navigator.clipboard.writeText(messageBody())
      setCopied(true)
      setStatus(emailReady ? 'copied' : 'missing')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setStatus('copy-failed')
    }
  }

  function inputProps(id, field) {
    return {
      id,
      name: field,
      value: form[field],
      onChange: (event) => update(field, event.target.value),
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `${id}-error` : undefined,
      className: fieldClass,
    }
  }

  return (
    <>
      <PageHero title={t('contactPage.heroTitle')} text={t('contactPage.heroText')} image={images.community} imageAlt={t('hero.imageAlt')} />
      <section className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <aside className="h-fit rounded-[1.75rem] bg-surface p-6 lg:sticky lg:top-28">
            <h2 className="text-2xl font-semibold">{t('contactPage.infoTitle')}</h2>
            <div className="mt-5">
              <ContactFacts />
            </div>
            <h3 className="mt-8 text-sm font-semibold text-primary">{t('contactPage.social')}</h3>
            <div className="mt-3">
              <SocialLinks showEmpty />
            </div>
          </aside>

          <div>
            <h2 className="text-3xl font-semibold">{t('contactPage.formTitle')}</h2>
            <Note className="mt-4">{t('contactPage.formNote')}</Note>
            <p className="mt-4 text-sm text-muted">{t('contactPage.requiredNote')}</p>
            <form className="mt-6 grid gap-4" noValidate onSubmit={openMailto}>
              <Field id="full-name" label={t('contactPage.name')} error={errors.name}>
                <input {...inputProps('full-name', 'name')} type="text" autoComplete="name" placeholder={t('contactPage.placeholders.name')} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="email" label={t('contactPage.email')} error={errors.email}>
                  <input {...inputProps('email', 'email')} type="email" autoComplete="email" inputMode="email" placeholder={t('contactPage.placeholders.email')} />
                </Field>
                <Field id="phone" label={t('contactPage.phone')} error={errors.phone}>
                  <input {...inputProps('phone', 'phone')} type="tel" autoComplete="tel" inputMode="tel" placeholder={t('contactPage.placeholders.phone')} />
                </Field>
              </div>
              <Field id="subject" label={t('contactPage.subject')} error={errors.subject}>
                <input {...inputProps('subject', 'subject')} type="text" placeholder={t('contactPage.placeholders.subject')} />
              </Field>
              <Field id="message" label={t('contactPage.message')} error={errors.message}>
                <textarea {...inputProps('message', 'message')} rows="6" placeholder={t('contactPage.placeholders.message')} />
              </Field>
              <div className="flex flex-wrap gap-3">
                {emailReady ? (
                  <Button type="submit">{t('contactPage.submit')}</Button>
                ) : (
                  <Button type="button" onClick={copyMessage}>
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copied ? t('contactPage.copied') : t('contactPage.copy')}
                  </Button>
                )}
                {emailReady ? (
                  <Button type="button" variant="outline" onClick={copyMessage}>
                    {copied ? t('contactPage.copied') : t('contactPage.copy')}
                  </Button>
                ) : null}
              </div>
              {status === 'mailto' ? <p role="status" className="rounded-2xl bg-primary-light px-4 py-3 text-sm">{t('contactPage.mailtoOpened')}</p> : null}
              {status === 'missing' ? <p role="status" className="rounded-2xl bg-secondary/15 px-4 py-3 text-sm">{t('contactPage.emailMissing')}</p> : null}
              {status === 'copied' ? <p role="status" className="text-sm font-semibold text-primary">{t('contactPage.copied')}</p> : null}
              {status === 'copy-failed' ? (
                <div role="status">
                  <p className="text-sm text-danger">{t('contactPage.copyFailed')}</p>
                  <textarea readOnly value={messageBody()} className={`${fieldClass} mt-2`} rows="6" />
                </div>
              ) : null}
            </form>
          </div>
        </Container>
      </section>
      {isConfigured(contactDetails.mapQuery) ? (
        <section className="pb-16 md:pb-24">
          <Container>
            <h2 className="text-3xl font-semibold">{t('contactPage.mapTitle')}</h2>
            <iframe
              title={t('contactPage.mapTitle')}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(contactDetails.mapQuery)}&z=15&output=embed`}
              className="mt-6 h-80 w-full rounded-[1.75rem] border border-line"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Container>
        </section>
      ) : null}
    </>
  )
}
