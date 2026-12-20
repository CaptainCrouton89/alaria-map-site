import { createElement, type SVGProps } from 'react';
import type { LocationType } from '@/types/location';

// One hand-drawn set of map icons, designed on a 16x16 grid for display at 16-18px.
// Solid silhouettes with small cut-outs (windows, doors), plus 1.6px round-cap strokes for
// the water and question-mark marks, so every icon carries the same visual weight.
// Everything that shows a location type (map markers, hover tooltip, search, pin tool) reads from here.
const ICON_PATHS: Record<LocationType, string> = {
  city: `<path fill-rule="evenodd" d="M0.5 6 2.5 2.5 4.5 6V8H5.5L8 .5 10.5 8H11.5V6L13.5 2.5 15.5 6V14H0.5Z M7 14v-2.5a1 1 0 0 1 2 0V14Z M7.5 5v2h1V5Z M1.5 9v2h1V9Z M13.5 9v2h1V9Z"/>`,
  town: `<path fill-rule="evenodd" d="M1 8 5 3.5V2h1.5v.9L9 6l.5-.5V14H1Z M3.5 14v-3h2v3Z M6 7.5v1.5h2V7.5Z M10.5 14V9.5L9.8 9 12.5 6l3 3-.5.5V14Z M12 14v-2h1.5v2Z"/>`,
  fortress: `<path fill-rule="evenodd" d="M1 14V2h3v2h1V2h2v2h2V2h2v2h1V2h3v12Z M6.5 14v-3.5a1.5 1.5 0 0 1 3 0V14Z M7.5 5.5v2h1v-2Z M2.5 6.5v2h1v-2Z M12.5 6.5v2h1v-2Z"/>`,
  ruins: `<path fill-rule="evenodd" d="M1 2h6.5v1.8H6.3v8.7h1.2V14H1v-1.5h1.2V3.8H1Z M9.5 14v-1.5h.8V8.2l1.2 1.4 1-2.4 1.2 1.9.8-.9v4.3h.8V14Z"/>`,
  wilderness: `<path fill-rule="evenodd" d="M6 1l3 4.5H8L10.5 9.5H9L11 13H7v2H5v-2H1L3 9.5H1.5L4 5.5H3Z M13 6l2.5 4h-1.2L16 13h-3v1.5h-1V13h-1l.0 0Z"/>`,
  water: `<path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M1 5c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 5 0M1 9c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 5 0M1 13c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 5 0"/>`,
  region: `<path fill-rule="evenodd" d="M2 1h1.8v14H2Z M4.8 2h9.2l-2.6 3.5L14 9H4.8Z"/>`,
  poi: `<path fill-rule="evenodd" d="M8 0.5l1.7 5.8L15.5 8l-5.8 1.7L8 15.5 6.3 9.7.5 8l5.8-1.7Z M8 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>`,
  uncategorized: `<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 5.5a3 3 0 1 1 4.5 2.6C8.5 8.7 8 9.2 8 10.5"/><circle cx="8" cy="13.5" r="1.2" fill="currentColor"/>`,
};

/** React version, for search results and the pinning tool. Colour comes from `currentColor`. */
export function LocationIcon({
  type,
  ...props
}: { type: LocationType } & SVGProps<SVGSVGElement>) {
  return createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 16 16',
    fill: 'currentColor',
    'aria-hidden': true,
    ...props,
    dangerouslySetInnerHTML: { __html: ICON_PATHS[type] },
  });
}

/** Ink colour on the parchment-coloured marker: the type colour, darkened so it holds at 16px. */
const inkFor = (color: string) => `color-mix(in srgb, ${color} 62%, #1d170c)`;

// SVG string for Leaflet divIcons (marker and tooltip). Colour comes from the CSS `color` of the parent.
export function getLocationIconSvgV2(type: LocationType): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">${ICON_PATHS[type]}</svg>`;
}
