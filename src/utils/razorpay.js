const CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js'

let loadingPromise = null

export function isRazorpayKeyConfigured(keyId) {
  return typeof keyId === 'string' && /^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId.trim())
}

export function loadRazorpayScript() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Razorpay needs a browser window.'))
  }

  if (window.Razorpay) {
    return Promise.resolve(window.Razorpay)
  }

  if (loadingPromise) {
    return loadingPromise
  }

  loadingPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${CHECKOUT_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve(window.Razorpay), { once: true })
      existing.addEventListener('error', () => reject(new Error('Razorpay script failed to load.')), { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = CHECKOUT_SRC
    script.async = true
    script.onload = () => resolve(window.Razorpay)
    script.onerror = () => {
      loadingPromise = null
      reject(new Error('Razorpay script failed to load.'))
    }
    document.body.appendChild(script)
  })

  return loadingPromise
}

/**
 * Opens Razorpay Checkout with the public Key ID only.
 * Never put the Razorpay Key Secret in frontend code.
 */
export async function openRazorpayCheckout(options) {
  const Razorpay = await loadRazorpayScript()
  if (!Razorpay) {
    throw new Error('Razorpay is unavailable.')
  }

  return new Promise((resolve, reject) => {
    const checkout = new Razorpay({
      ...options,
      handler(response) {
        resolve(response)
      },
      modal: {
        ondismiss() {
          reject(new Error('cancelled'))
        },
      },
    })

    checkout.on('payment.failed', (event) => {
      reject(event?.error || new Error('Payment failed.'))
    })

    checkout.open()
  })
}
