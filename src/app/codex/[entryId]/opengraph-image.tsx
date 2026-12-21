import { ImageResponse } from 'next/og';
import { getEntryById } from '@/lib/codex-data';
import { determineAtmosphere, getAtmosphereVisual, atmosRgba } from '@/lib/atmosphere';
import { META_TYPE_LABELS } from './type-labels';

// The link preview for one entry: its name and type over its painted banner. An entry without a
// banner gets the site-wide painting, darkened, so the name still leads.
export const alt = 'An entry in the Codex of Alaria';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Satori cannot decode WebP, so backgrounds are 1200×630 JPEG copies on R2:
// images/<id>/social.jpg beside each banner (uploaded by scripts/generate-images.mts), and
// images/_site/social.jpg, a copy of src/app/opengraph-image.jpg.
const R2_IMAGES = 'https://pub-2f7d72a936214040b067e1f9ffc82e63.r2.dev/images/';
const SITE_BACKGROUND = `${R2_IMAGES}_site/social.jpg`;
const CINZEL = 'https://fonts.gstatic.com/s/cinzel/v26/8vIU7ww63mVu7gtR-kwKxNvkNOjw-gjgTYo.ttf';
const GARAMOND = 'https://fonts.gstatic.com/s/ebgaramond/v33/SlGDmQSNjdsmc35JDF1K5E55YMjF_7DPuGi-6_RUAw.ttf';

async function jpeg(url: string): Promise<string | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  return `data:image/jpeg;base64,${Buffer.from(await res.arrayBuffer()).toString('base64')}`;
}

async function background(banner: string | undefined): Promise<{ src: string | null; own: boolean }> {
  if (banner?.startsWith(R2_IMAGES) && banner.endsWith('/banner.webp')) {
    const src = await jpeg(banner.replace(/\/banner\.webp$/, '/social.jpg'));
    if (src) return { src, own: true };
  }
  return { src: await jpeg(SITE_BACKGROUND), own: false };
}

async function font(url: string): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`font ${url}: ${res.status}`);
  return res.arrayBuffer();
}

const FULL = { position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex' } as const;

export default async function Image({ params }: { params: Promise<{ entryId: string }> }) {
  const { entryId } = await params;
  const entry = await getEntryById(entryId);
  const name = entry?.name ?? 'The Codex of Alaria';
  const typeLabel = (entry?.entityType && META_TYPE_LABELS[entry.entityType]) || 'Entry';
  const accent = getAtmosphereVisual(determineAtmosphere(entry?.tags ?? []));
  const [bg, cinzel, garamond] = await Promise.all([background(entry?.banner), font(CINZEL), font(GARAMOND)]);
  const titleSize = name.length > 34 ? 60 : name.length > 20 ? 76 : 92;
  const shade = bg.own
    ? 'linear-gradient(180deg, rgba(8,7,5,0) 30%, rgba(8,7,5,0.6) 60%, rgba(8,7,5,0.94) 100%)'
    : 'linear-gradient(180deg, rgba(8,7,5,0.55) 0%, rgba(8,7,5,0.75) 55%, rgba(8,7,5,0.95) 100%)';

  return new ImageResponse(
    (
      <div style={{ ...FULL, position: 'relative', background: '#0d0b09' }}>
        {bg.src && <img src={bg.src} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0 }} alt="" />}
        <div style={{ ...FULL, background: shade }} />
        <div style={{ position: 'absolute', left: 64, right: 64, bottom: 52, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontFamily: 'Cinzel', fontSize: 26, letterSpacing: 6, color: atmosRgba(accent, 1),
            textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}>
            {typeLabel.toUpperCase()}
          </div>
          <div style={{ display: 'flex', fontFamily: 'Cinzel', fontSize: titleSize, lineHeight: 1.05, color: '#f4ead2', marginTop: 8,
            textShadow: '0 2px 14px rgba(0,0,0,0.85)' }}>
            {name}
          </div>
          <div style={{ display: 'flex', fontFamily: 'Garamond', fontSize: 30, color: 'rgba(244,234,210,0.85)', marginTop: 14,
            textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}>
            The Codex of Alaria · world.alariawiki.online
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Cinzel', data: cinzel, weight: 600, style: 'normal' },
        { name: 'Garamond', data: garamond, weight: 400, style: 'normal' },
      ],
    },
  );
}
