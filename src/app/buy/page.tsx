import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PrimaryNav } from '@/components/PrimaryNav';
import { BuyCheckoutButton } from './BuyCheckoutButton';
import { getStripe } from '@/lib/stripe';
import { getPriceId } from '@/lib/purchase';
import { TILES_BASE_URL, fetchTileConfig } from '@/lib/tiles';

// Price comes live from Stripe; never serve a cached amount.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Buy the full map',
  description: 'The full-resolution Alaria world map as a digital download.',
};

interface Offer {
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
    return { price: formatted };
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

  const details = ['PNG', ...(dimensions ? [dimensions] : []), 'personal use'].join(' · ');

  return (
    <div className="min-h-screen w-full bg-parchment text-ink">
      <PrimaryNav active="map" />

      <main className="mx-auto w-full max-w-5xl px-5 pb-12 pt-16 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gold hover:text-[#f3dd8a] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to the map
        </Link>

        <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] md:items-center md:gap-10">
          {/* Preview: the four zoom-1 tiles that make up the whole map */}
          <div
            role="img"
            aria-label="Reduced preview of the whole Alaria world map"
            className="mx-auto w-full max-w-[min(100%,34rem)] overflow-hidden rounded-xl border border-border bg-[var(--parchment-dark)] shadow-md"
          >
            {/* Zoom 0 is a 3x3 tile grid; the image fills its top-left 2.5 x 2.5 tiles. */}
            <div className="relative aspect-square overflow-hidden">
              <div className="grid grid-cols-3 w-[120%]">
                {[0, 1, 2].flatMap((y) =>
                  [0, 1, 2].map((x) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={`${x}-${y}`}
                      src={`${TILES_BASE_URL}/0/${x}/${y}.webp`}
                      alt=""
                      className="block aspect-square w-full"
                    />
                  )),
                )}
              </div>
            </div>
          </div>

          <section className="order-first md:order-none">
            <h1 className="font-display text-2xl font-semibold leading-tight text-balance">Alaria World Map</h1>
            <p className="mt-1 text-sm text-ink-muted">{details}</p>

            {offer ? (
              <div className="mt-4">
                <BuyCheckoutButton label={`Checkout · ${offer.price}`} />
                <p className="mt-2 text-sm text-ink-muted">Download appears after payment.</p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-ink-muted text-pretty">
                We can&apos;t show the current price right now, so checkout is paused. Please try again in a few minutes.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
