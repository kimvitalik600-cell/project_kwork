interface SandboxCheckoutOptions {
  donationId: string
}

export async function startStripeSandboxCheckout(options: SandboxCheckoutOptions) {
  const paymentLink = import.meta.env.VITE_STRIPE_TEST_PAYMENT_LINK as string | undefined
  if (paymentLink) {
    const url = new URL(paymentLink)
    url.searchParams.set('client_reference_id', options.donationId)
    window.location.href = url.toString()
    return
  }

  throw new Error('Stripe sandbox is not configured. Set VITE_STRIPE_TEST_PAYMENT_LINK in .env')
}
