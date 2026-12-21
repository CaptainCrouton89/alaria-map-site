import Link from 'next/link';
import { ArrowLeft, FileImage, Mail, ShieldCheck } from 'lucide-react';
import { PrimaryNav } from '@/components/PrimaryNav';
import { BuyCheckoutButton } from './BuyCheckoutButton';
import { getStripe } from '@/lib/stripe';
import { getPriceId, PRODUCT_LABEL } from '@/lib/purchase';
import { TILES_BASE_URL, fetchTileConfig } from '@/lib/tiles';

// Price comes live from Stripe; never serve a cached amount.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Buy the full map',
  description: 'The full-resolution Alaria world map as a digital download.',
};

interface Offer {
  name: string;
  description: string | null;
  price: string;
}

/** Read the Price and its Product from Stripe. Returns null when anything is missing or Stripe is unreachable. */
async function loadOffer(): Promise<Offer | null> {
  try {
    const price = await getStripe().prices.retrieve(getPriceId(), { expand: ['product'] });
    const product = price.product;
    if (
      !price.active ||
      price.type !== 'one_time' ||
      price.unit_amount == null ||
      typeof product === 'string' ||
      product.deleted ||
      !product.active
    ) {
      return null;
    }
    const amount = price.unit_amount / 100;
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: price.currency.toUpperCase(),
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount);
    return { name: product.name, description: product.description, price: formatted };
  } catch (err) {
    console.error('[buy] could not load price from Stripe:', err);
    return null;
  }
}

async function loadDimensions(): Promise<string | null> {
  try {
    const c = await fetchTileConfig();
    return `${c.imageWidth.toLocaleString('en-US')} × ${c.imageHeight.toLocaleString('en-US')} px`;
  } catch {
    return null;
  }
}

export default async function BuyPage() {
  const [offer, dimensions] = await Promise.all([loadOffer(), loadDimensions()]);

  const facts: { label: string; value: string }[] = [
    { label: 'Format', value: 'PNG image' },
    ...(dimensions ? [{ label: 'Size', value: dimensions }] : []),
    { label: 'License', value: 'Personal use' },
  ];

  return (
    <div className="min-h-screen w-full bg-parchment text-ink">
      <PrimaryNav active="map" />

      <main className="mx-auto w-full max-w-5xl px-5 pb-16 pt-16 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-[#f3dd8a] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to the map
        </Link>

        <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-start">
          {/* Preview: the four zoom-1 tiles that make up the whole map */}
          <figure className="m-0 mx-auto w-full max-w-[min(100%,34rem)]">
            <div className="overflow-hidden rounded-xl border border-border bg-[var(--parchment-dark)] shadow-md">
              <div className="grid grid-cols-2 aspect-square">
                {[
                  [0, 0],
                  [1, 0],
                  [0, 1],
                  [1, 1],
                ].map(([x, y]) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={`${x}-${y}`}
                    src={`${TILES_BASE_URL}/1/${x}/${y}.webp`}
                    alt=""
                    className="block h-full w-full object-cover"
                  />
                ))}
              </div>
            </div>
            <figcaption className="mt-2 text-xs text-ink-muted text-pretty">
              A reduced preview of the whole map. The download is the full-resolution image{dimensions ? ` at ${dimensions}` : ''}.
            </figcaption>
          </figure>

          <section className="order-first md:order-none rounded-xl border border-border bg-[var(--parchment-light)] p-6 shadow-md">
            <p className="text-xs uppercase tracking-[0.18em] text-gold-muted">Digital download</p>
            <h1 className="mt-1 font-display text-2xl font-semibold leading-tight text-balance">
              {offer?.name ?? PRODUCT_LABEL}
            </h1>

            {offer ? (
              <>
                <p className="mt-3 font-display text-4xl font-semibold text-gold">{offer.price}</p>
                <p className="text-xs text-ink-muted">One-time payment. No subscription.</p>
                {offer.description && (
                  <p className="mt-3 text-sm text-ink-muted text-pretty">{offer.description}</p>
                )}
              </>
            ) : (
              <p className="mt-3 text-sm text-ink-muted text-pretty">
                We can&apos;t show the current price right now, so checkout is paused. Please try again in a few minutes.
              </p>
            )}

            <div className="mt-5">
              {offer ? (
                <BuyCheckoutButton label={`Continue to secure checkout · ${offer.price}`} />
              ) : (
                <p className="text-sm text-ink-muted">Nothing has been charged.</p>
              )}
            </div>

            <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-2">
                  <dt className="text-ink-muted">{f.label}</dt>
                  <dd className="text-right">{f.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>You pay on Stripe&apos;s secure checkout page, then return to this site with your download.</span>
              </li>
              <li className="flex gap-3">
                <FileImage className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>The download button appears as soon as the payment clears. Bookmark that page to download again later.</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>Stripe emails a receipt to the address you enter at checkout.</span>
              </li>
            </ul>

          </section>
        </div>
      </main>
    </div>
  );
}
