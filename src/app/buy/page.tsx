import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PrimaryNav } from '@/components/PrimaryNav';
import { BuyCheckoutButton } from './BuyCheckoutButton';
import { getStripe } from '@/lib/stripe';
import { getPriceId } from '@/lib/purchase';
import { fetchTileConfig } from '@/lib/tiles';
import { DISCORD_INVITE } from '@/lib/discord';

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

  const details = ['PNG', ...(dimensions ? [dimensions] : []), 'about 650 MB'].join(' · ');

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
          {/* Preview: whole map stitched from the zoom-2 tiles, without the site watermark */}
          <div className="mx-auto w-full max-w-[min(100%,34rem)] overflow-hidden rounded-xl border border-border bg-[var(--parchment-dark)] shadow-md">
            <Image
              src="/buy-preview.webp"
              alt="Reduced preview of the whole Alaria world map"
              width={1600}
              height={1600}
              priority
              sizes="(min-width: 768px) 544px, 100vw"
              className="block h-auto w-full"
            />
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

        <div className="mt-12 grid gap-8 border-t border-border pt-8 text-sm leading-relaxed text-ink-muted sm:grid-cols-3">
          <section>
            <h2 className="font-display text-base font-semibold text-ink">What you get</h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-pretty">
              <li>The whole world of Alaria as one PNG{dimensions ? `, ${dimensions}` : ''}.</li>
              <li>The same artwork as the interactive map, at its full detail, with every label and the legend.</li>
              <li>No watermark.</li>
              <li>The file is about 650 MB. Use a desktop computer and a fast connection; many image viewers and phones can&apos;t open an image this large. Photoshop, GIMP, Affinity Photo and most virtual tabletops handle it.</li>
              <li>At 300 DPI it prints about 68 × 68 inches (173 cm) at full detail.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-base font-semibold text-ink">How checkout works</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-4 text-pretty">
              <li>Checkout opens on Stripe&apos;s secure payment page.</li>
              <li>After you pay, you return here and the download button appears straight away.</li>
              <li>Stripe emails a receipt to the address you enter.</li>
            </ol>
            <p className="mt-2 text-pretty">It is a one-time payment. There is no account and no subscription. Keep the download page open until the file finishes, and save the file somewhere safe.</p>
          </section>
          <section>
            <h2 className="font-display text-base font-semibold text-ink">Licence</h2>
            <p className="mt-2 text-pretty">Personal use. You may:</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-pretty">
              <li>use it in your own games and on virtual tabletops;</li>
              <li>print it for yourself or your table;</li>
              <li>crop or edit it for your own campaign.</li>
            </ul>
            <p className="mt-2 text-pretty">You may not resell or redistribute the file, or use it in a commercial product, without written permission. For anything else, ask on the <a href={DISCORD_INVITE} className="text-gold hover:text-[#f3dd8a]">community Discord</a>.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
