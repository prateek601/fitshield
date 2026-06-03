const DEFAULT_CONTEXT = {
  restaurantName: 'Bella Italia',
  ownerName: 'Maria Rossi',
  subscription: {
    planName: 'FitShield Pro',
    price: 2999,
    currency: 'INR',
    billingCycle: 'monthly',
    validFrom: '2026-06-03',
    validUntil: '2027-06-02',
  },
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function formatPrice(amount, currency) {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
  }).format(amount / 100)
}

export async function fetchOnboardingContext(searchParams) {
  await delay(400)

  const restaurantName =
    searchParams.get('restaurant') ||
    searchParams.get('restaurantName') ||
    DEFAULT_CONTEXT.restaurantName

  const ownerName =
    searchParams.get('owner') ||
    searchParams.get('ownerName') ||
    DEFAULT_CONTEXT.ownerName

  const planFromUrl = searchParams.get('plan')
  const priceFromUrl = searchParams.get('price')

  const subscription = { ...DEFAULT_CONTEXT.subscription }

  if (planFromUrl) {
    subscription.planName = decodeURIComponent(planFromUrl)
  }

  if (priceFromUrl) {
    const parsed = Number(priceFromUrl)
    if (!Number.isNaN(parsed)) {
      subscription.price = parsed
    }
  }

  return {
    restaurantName: decodeURIComponent(restaurantName),
    ownerName: decodeURIComponent(ownerName),
    subscription: {
      ...subscription,
      priceFormatted: formatPrice(
        subscription.price,
        subscription.currency,
      ),
    },
  }
}

const PROCESSING_MS = 24 * 60 * 60 * 1000

export async function uploadMenu(file, { shouldFail } = {}) {
  await delay(1800)

  if (!file) {
    throw new Error('No file provided')
  }

  if (shouldFail) {
    throw new Error('Upload failed')
  }

  const uploadedAt = new Date().toISOString()

  return {
    success: true,
    fileId: `menu_${Date.now()}`,
    fileName: file.name,
    uploadedAt,
    processingEndsAt: Date.now() + PROCESSING_MS,
  }
}
