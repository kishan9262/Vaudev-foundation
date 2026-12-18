import { useMemo, useState } from 'react'
import { CreditCard, ExternalLink, LoaderCircle } from 'lucide-react'
import { razorpayConfig } from '../../data/donation'
import { siteConfig } from '../../data/siteConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { formatMessage, isConfigured, isValidEmail, isValidPhone } from '../../utils/helpers'
import { isRazorpayKeyConfigured, openRazorpayCheckout } from '../../utils/razorpay'
import { Button } from '../common/Button'
import { Note } from '../common/Note'

const inputClass =
  'mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-primary'

export function RazorpayDonate() {
  const { t, language, tx } = useLanguage()
  const keyReady = isRazorpayKeyConfigured(razorpayConfig.keyId)
  const linkReady = isConfigured(razorpayConfig.paymentLink)
  const amounts = razorpayConfig.suggestedAmounts || []

  const [amount, setAmount] = useState(String(amounts[1] || amounts[0] || 500))
  const [customAmount, setCustomAmount] = useState('')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [donorPhone, setDonorPhone] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [paymentId, setPaymentId] = useState('')

  const usingCustom = customAmount.trim() !== ''
  const selectedAmount = usingCustom ? Number(customAmount) : Number(amount)

  const amountValid = Number.isFinite(selectedAmount) && selectedAmount >= 1
  const emailOk = !donorEmail.trim() || isValidEmail(donorEmail)
  const phoneOk = !donorPhone.trim() || isValidPhone(donorPhone)

  const themeColor = useMemo(() => '#176B45', [])

  if (!razorpayConfig.enabled && !keyReady && !linkReady) {
    return (
      <article className="rounded-[1.75rem] border border-dashed border-line bg-surface p-6 md:p-8">
        <h2 className="text-2xl font-semibold md:text-3xl">{t('donatePage.razorpay.title')}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">{t('donatePage.razorpay.setupNote')}</p>
        <Note className="mt-5">{t('donatePage.razorpay.secretWarning')}</Note>
      </article>
    )
  }

  async function startPayment(event) {
    event.preventDefault()
    setError('')
    setPaymentId('')

    if (!keyReady) {
      setError(t('donatePage.razorpay.missingKey'))
      return
    }

    if (!amountValid) {
      setError(t('donatePage.razorpay.invalidAmount'))
      return
    }

    if (!emailOk) {
      setError(t('donatePage.razorpay.invalidEmail'))
      return
    }

    if (!phoneOk) {
      setError(t('donatePage.razorpay.invalidPhone'))
      return
    }

    setBusy(true)

    try {
      const response = await openRazorpayCheckout({
        key: razorpayConfig.keyId.trim(),
        amount: Math.round(selectedAmount * 100),
        currency: razorpayConfig.currency || 'INR',
        name: tx(siteConfig.name),
        description: tx(razorpayConfig.description),
        image: undefined,
        theme: { color: themeColor },
        prefill: {
          name: donorName.trim() || undefined,
          email: donorEmail.trim() || undefined,
          contact: donorPhone.trim() || undefined,
        },
        notes: {
          foundation: 'Vasudev Humanity Foundation',
          source: 'website-donate-page',
          language,
        },
      })

      if (response?.razorpay_payment_id) {
        setPaymentId(response.razorpay_payment_id)
      } else {
        setError(t('donatePage.razorpay.incomplete'))
      }
    } catch (err) {
      if (err?.message === 'cancelled') {
        setError(t('donatePage.razorpay.cancelled'))
      } else {
        setError(t('donatePage.razorpay.failed'))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className="rounded-[1.75rem] border border-primary/20 bg-primary-light/60 p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">{t('donatePage.razorpay.eyebrow')}</p>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">{t('donatePage.razorpay.title')}</h2>
          <p className="mt-3 leading-relaxed text-muted">{t('donatePage.razorpay.text')}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
          <CreditCard size={16} aria-hidden="true" />
          Razorpay
        </span>
      </div>

      {keyReady ? (
        <form className="mt-8 space-y-6" onSubmit={startPayment} noValidate>
          <fieldset>
            <legend className="text-sm font-semibold text-ink">{t('donatePage.razorpay.amountLabel')}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {amounts.map((value) => {
                const selected = !usingCustom && Number(amount) === value
                return (
                  <button
                    key={value}
                    type="button"
                    className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold transition ${
                      selected ? 'bg-primary text-white' : 'bg-white text-ink hover:bg-white/80'
                    }`}
                    onClick={() => {
                      setAmount(String(value))
                      setCustomAmount('')
                      setError('')
                    }}
                    aria-pressed={selected}
                  >
                    ₹{value.toLocaleString('en-IN')}
                  </button>
                )
              })}
            </div>
            <label className="mt-4 block text-sm font-semibold text-ink" htmlFor="razorpay-custom-amount">
              {t('donatePage.razorpay.customAmount')}
            </label>
            <input
              id="razorpay-custom-amount"
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              className={inputClass}
              placeholder={t('donatePage.razorpay.customPlaceholder')}
              value={customAmount}
              onChange={(event) => {
                setCustomAmount(event.target.value)
                setError('')
              }}
            />
          </fieldset>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block text-sm font-semibold text-ink" htmlFor="razorpay-name">
              {t('donatePage.razorpay.name')}
              <input
                id="razorpay-name"
                type="text"
                autoComplete="name"
                className={inputClass}
                value={donorName}
                onChange={(event) => setDonorName(event.target.value)}
                placeholder={t('donatePage.razorpay.namePlaceholder')}
              />
            </label>
            <label className="block text-sm font-semibold text-ink" htmlFor="razorpay-email">
              {t('donatePage.razorpay.email')}
              <input
                id="razorpay-email"
                type="email"
                autoComplete="email"
                className={inputClass}
                value={donorEmail}
                onChange={(event) => setDonorEmail(event.target.value)}
                placeholder={t('donatePage.razorpay.emailPlaceholder')}
                aria-invalid={emailOk ? undefined : true}
              />
            </label>
            <label className="block text-sm font-semibold text-ink" htmlFor="razorpay-phone">
              {t('donatePage.razorpay.phone')}
              <input
                id="razorpay-phone"
                type="tel"
                autoComplete="tel"
                className={inputClass}
                value={donorPhone}
                onChange={(event) => setDonorPhone(event.target.value)}
                placeholder={t('donatePage.razorpay.phonePlaceholder')}
                aria-invalid={phoneOk ? undefined : true}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" variant="secondary" disabled={busy}>
              {busy ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <CreditCard size={18} aria-hidden="true" />}
              {busy
                ? t('donatePage.razorpay.processing')
                : formatMessage(t('donatePage.razorpay.payNow'), {
                    amount: amountValid ? selectedAmount.toLocaleString('en-IN') : '—',
                  })}
            </Button>
            {linkReady ? (
              <Button href={razorpayConfig.paymentLink.trim()} variant="outline">
                <ExternalLink size={16} aria-hidden="true" />
                {t('donatePage.razorpay.openLink')}
              </Button>
            ) : null}
          </div>
        </form>
      ) : (
        <div className="mt-6 space-y-4">
          <p className="text-sm leading-relaxed text-muted">{t('donatePage.razorpay.linkOnlyNote')}</p>
          {linkReady ? (
            <Button href={razorpayConfig.paymentLink.trim()} variant="secondary">
              <ExternalLink size={16} aria-hidden="true" />
              {t('donatePage.razorpay.openLink')}
            </Button>
          ) : null}
        </div>
      )}

      {error ? (
        <p role="alert" className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}

      {paymentId ? (
        <div role="status" className="mt-5 rounded-2xl bg-white px-4 py-4 text-sm leading-relaxed text-ink">
          <p className="font-semibold text-primary">{t('donatePage.razorpay.successTitle')}</p>
          <p className="mt-2 text-muted">{t('donatePage.razorpay.successText')}</p>
          <p className="mt-3 break-all font-mono text-xs sm:text-sm">
            {t('donatePage.razorpay.paymentId')}: {paymentId}
          </p>
        </div>
      ) : null}

      <p className="mt-6 text-xs leading-relaxed text-muted">{t('donatePage.razorpay.receiptNote')}</p>
    </article>
  )
}
