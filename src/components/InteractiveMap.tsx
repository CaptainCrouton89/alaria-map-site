'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Location, MapConfig } from '@/types/location';
import { LOCATION_COLORS } from '@/types/location';
import type { LocationType } from '@/types/location';
import { getLocationIconSvgV2, LocationIcon } from '@/lib/icons';
import { DiscordInvite } from '@/components/DiscordInvite';
import { readyForInvite } from '@/lib/discord';
import { BACKDROP_ZOOM, createBackdropTiles } from '@/lib/backdropTiles';
import { enableSmoothWheelZoom } from '@/lib/smoothWheelZoom';
import { clipTilesToWorld } from '@/lib/clipTilesToWorld';
import { createSurround, type Surround } from '@/lib/surround/createSurround';
import { OPENING_ZOOM } from '@/lib/tiles';
import { readSavedView, saveView } from '@/lib/savedView';
import { createPlaneLayers, type PlaneLayers } from '@/lib/planeLayers';
import type { PlaneId } from '@/lib/planes';
import { PlaneEntryLink, PlanePicker, PlaneTitle, type PlaneTitleState } from '@/components/PlanePicker';

// Marker key entries, in the order a reader meets them (settlements, then land, then the rest).
const LEGEND: { type: LocationType; label: string }[] = [
  { type: 'city', label: 'City' },
  { type: 'town', label: 'Town' },
  { type: 'fortress', label: 'Fortress' },
  { type: 'ruins', label: 'Ruins' },
  { type: 'region', label: 'Region' },
  { type: 'wilderness', label: 'Wilderness' },
  { type: 'water', label: 'Water' },
  { type: 'poi', label: 'Point of interest' },
  { type: 'uncategorized', label: 'Not yet typed' },
];

function MapLegend({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);
  return (
    <div className="text-ink">
      {open && (
        <div
          id="map-legend-list"
          className="absolute bottom-full left-0 mb-2 w-52 max-h-[calc(100dvh-11.5rem)] pointer-fine:max-h-[calc(100dvh-14rem)] overflow-y-auto rounded-lg border border-border/60 bg-sidebar/95 backdrop-blur-sm p-3 shadow-[0_6px_22px_rgba(0,0,0,0.5)]"
        >
          <h2 className="mb-2 font-display text-[11px] uppercase tracking-[0.14em] text-ink-muted">Marker key</h2>
          <ul className="space-y-1.5">
            {LEGEND.map(({ type, label }) => (
              <li key={type} className="flex items-center gap-2.5 text-[13px]">
                <span className="pinned-marker-container" style={{ ['--marker-color' as string]: LOCATION_COLORS[type], width: 28, height: 28, cursor: 'default' }}>
                  <span className="pinned-marker-bg" />
                  <span className="pinned-marker-icon">
                    <LocationIcon type={type} className="h-full w-full" />
                  </span>
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="map-legend-list"
        onClick={() => setOpen(!open)}
        className="flex h-9 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded border border-border/40 bg-sidebar/85 px-3 text-xs text-ink-muted backdrop-blur-sm transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-gold"
      >
        <span aria-hidden className="inline-block h-2 w-2 rotate-45 bg-gold" />
        Key
      </button>
    </div>
  );
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Pins are kept this far beyond each edge of the view, as a fraction of its size.
const VIEW_MARGIN = 0.25;

const PIN_SIZE = 28;

// How strongly a city's thread shows in the Ethereal and Nethereal Planes, by its pin's zoom level
const threadStrength = (zoomLevel: number) => (zoomLevel <= 3 ? 1 : zoomLevel === 4 ? 0.6 : 0.3);

// Which pins show, by how far the zoom level is past the pin's own (matches /pin):
//   0 → at the pin's main zoom, full brightness
//   1 → one zoom closer in, slightly smaller and faded
//   anything else → hidden
const showsAt = (levelsPast: number) => levelsPast === 0 || levelsPast === 1;

const typeLabel = (type: LocationType) => type.charAt(0).toUpperCase() + type.slice(1);

const pinIcon = (type: LocationType) =>
  L.divIcon({
    className: 'pinned-marker',
    html: `
      <div class="pinned-marker-container" style="--marker-color: ${LOCATION_COLORS[type]};">
        <span class="pinned-marker-bg"></span>
        <span class="pinned-marker-icon">
          <span style="display: inline-flex; width: 100%; height: 100%;">${getLocationIconSvgV2(type)}</span>
        </span>
      </div>
    `,
    iconSize: [PIN_SIZE, PIN_SIZE],
    iconAnchor: [PIN_SIZE / 2, PIN_SIZE / 2],
  });

// Hover peek: name + type, plus the blurb when we have one, and a "click for more"
// hint. The richer card is the desktop tier-1 of hover → click (sidebar) → codex page.
const pinCardHtml = (location: Location) => `<div class="pin-tip">
    <div class="pin-tip-head">
      <span class="pin-tip-icon" style="--marker-color: ${LOCATION_COLORS[location.type]};">${getLocationIconSvgV2(location.type)}</span>
      <span class="pin-tip-id">
        <span class="pin-tip-name">${escapeHtml(location.name)}</span>
        <span class="pin-tip-type">${escapeHtml(typeLabel(location.type))}</span>
      </span>
    </div>
    ${location.blurb ? `<div class="pin-tip-blurb">${escapeHtml(location.blurb)}</div>` : ''}
    <span class="pin-tip-hint">Click for more &rarr;</span>
  </div>`;

interface InteractiveMapProps {
  locations: Location[];
  config: MapConfig;
  tilesPath: string;
  onLocationSelect?: (location: Location) => void;
  selectedLocationId?: string;
  /** `returning` is true when the map opened where this visitor last left it. */
  onMapReady?: (returning: boolean) => void;
  inviteBlocked: boolean;
  pinsVisible?: boolean;
  flyTo?: { coordinates: [number, number]; zoomLevel: number } | null;
  plane: PlaneId;
  onPlaneChange: (plane: PlaneId) => void;
}

export function InteractiveMap({
  locations,
  config,
  tilesPath,
  onLocationSelect,
  selectedLocationId,
  onMapReady,
  inviteBlocked,
  pinsVisible = true,
  flyTo,
  plane,
  onPlaneChange,
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const selectedIdRef = useRef<string | undefined>(undefined);
  const hasNotifiedReady = useRef(false);
  // Read once, before the map starts saving its own view
  const [savedView] = useState(readSavedView);
  const surroundRef = useRef<Surround | null>(null);
  const planeLayersRef = useRef<PlaneLayers | null>(null);
  // The plane on screen, which is behind `plane` while the cloud between them closes
  const shownPlaneRef = useRef<PlaneId>('material');
  const [shownPlane, setShownPlane] = useState<PlaneId>('material');
  const [planeTitle, setPlaneTitle] = useState<PlaneTitleState | null>(null);
  // A place chosen from another plane, opened as soon as the Material Plane is back
  const landingRef = useRef<InteractiveMapProps['flyTo']>(null);
  const [openPanel, setOpenPanel] = useState<'key' | 'planes' | null>(null);
  const [inviteReady, setInviteReady] = useState(() => readyForInvite());

  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    // Tile grid bounds (whole tiles, so a little larger than the image)
    const scale = Math.pow(2, config.maxZoom);
    const tilesX = Math.ceil(config.imageWidth / (config.tileSize * scale));
    const tilesY = Math.ceil(config.imageHeight / (config.tileSize * scale));
    const boundsWidth = tilesX * config.tileSize;
    const boundsHeight = tilesY * config.tileSize;

    // CRS.Simple: origin at bottom-left, y increases upward
    // Our tiles: y=0 at top of image
    // Solution: put image in negative y space so y=0 tile row is at the top
    const bounds = L.latLngBounds([-boundsHeight, 0], [0, boundsWidth]);
    // The painted world itself, in the same units (image pixels at zoom 0), used for framing.
    const worldW = config.imageWidth / scale;
    const worldH = config.imageHeight / scale;
    const world = L.latLngBounds([-worldH, 0], [0, worldW]);
    // Room for the border, and on top for the floating nav (56px tall).
    const FIT_PAD_TL = L.point(24, 84);
    const FIT_PAD_BR = L.point(24, 48);

    const map = L.map(mapRef.current, {
      crs: L.CRS.Simple,
      minZoom: config.minZoom,
      maxZoom: config.maxZoom,
      maxBounds: world.pad(0.15),
      maxBoundsViscosity: 1.0,
      zoomControl: true,
      attributionControl: false,
      preferCanvas: true,
      fadeAnimation: false,
      // Zoom rests anywhere between levels, so nothing snaps at the end of a scroll or pinch.
      zoomSnap: 0,
      scrollWheelZoom: false,
    });
    const disableSmoothWheelZoom = enableSmoothWheelZoom(map);

    // The smallest zoom shows the whole world fitted to the viewport (fractional, so it
    // fills any window size); wheel/button zoom below it is clamped here.
    // getBoundsZoom clamps to the current minZoom, which is lifted while measuring.
    const fitZoom = () => {
      const { minZoom } = map.options;
      map.options.minZoom = -Infinity;
      const zoom = map.getBoundsZoom(world, false, FIT_PAD_TL.add(FIT_PAD_BR));
      map.options.minZoom = minZoom;
      return zoom;
    };
    const applyMinZoom = () => map.setMinZoom(Math.min(fitZoom(), config.minZoom));
    applyMinZoom();
    map.on('resize', applyMinZoom);

    const FitControl = L.Control.extend({
      onAdd() {
        const btn = L.DomUtil.create('button', 'map-fit-control') as HTMLButtonElement;
        btn.type = 'button';
        btn.title = 'Show the whole world';
        btn.setAttribute('aria-label', 'Show the whole world');
        btn.innerHTML =
          '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>';
        L.DomEvent.disableClickPropagation(btn);
        L.DomEvent.on(btn, 'click', () => {
          map.flyToBounds(world, { paddingTopLeft: FIT_PAD_TL, paddingBottomRight: FIT_PAD_BR, duration: 0.8 });
        });
        return btn;
      },
    });
    new FitControl({ position: 'topleft' }).addTo(map);

    const tileLayer = L.tileLayer(`${tilesPath}/{z}/{x}/{y}.webp`, {
      // Fitting a small window zooms out below the lowest tile level; show those tiles scaled down.
      minZoom: config.minZoom - 2,
      minNativeZoom: config.minZoom,
      maxZoom: config.maxZoom,
      noWrap: true,
      tileSize: config.tileSize,
      keepBuffer: 3,
      updateWhenIdle: false,
      bounds: bounds,
    });
    clipTilesToWorld(tileLayer, config).addTo(map);

    // Notify when tiles have loaded
    const notifyReady = () => {
      if (!hasNotifiedReady.current) {
        hasNotifiedReady.current = true;
        onMapReady?.(savedView !== null);
      }
    };

    tileLayer.on('load', notifyReady);
    // After the first sharp tiles, so the backdrop does not slow the opening view.
    let backdrop: L.TileLayer | undefined;
    tileLayer.once('load', () => {
      const added = createBackdropTiles(tilesPath, config, world).addTo(map);
      backdrop = added;
      // Zoomed out, the backdrop is the more detailed of the two, so it goes on top.
      const order = () => {
        const zIndex = map.getZoom() < BACKDROP_ZOOM - 0.5 ? 2 : 0;
        if (added.options.zIndex !== zIndex) added.setZIndex(zIndex);
      };
      map.on('zoomend', order);
      if (added.isLoading()) added.once('load', order);
      else order();
    });

    // Fallback timeout in case tiles fail to load
    const timeoutId = setTimeout(notifyReady, 3000);

    map.on('moveend', () => saveView(map));
    if (savedView) map.setView(savedView.center, savedView.zoom, { animate: false });
    else map.setView(world.getCenter(), OPENING_ZOOM, { animate: false });
    const surround = createSurround(map, world, fitZoom, (FIT_PAD_TL.y - FIT_PAD_BR.y) / 2, (path) => {
      // A new tab, so the slow-loading map stays open behind the entry.
      window.open(path, '_blank', 'noopener');
    });

    // Zoom, fit and flyTo also move the map, but only manual drags fire dragend.
    map.on('dragend', ({ distance }) => {
      setInviteReady(readyForInvite({ widths: distance / map.getSize().x }));
    });

    leafletMapRef.current = map;
    surroundRef.current = surround;
    planeLayersRef.current = createPlaneLayers(map, () => (backdrop ? [tileLayer, backdrop] : [tileLayer]), tilesPath, config, world);

    return () => {
      clearTimeout(timeoutId);
      disableSmoothWheelZoom();
      surround.remove();
      map.remove();
      leafletMapRef.current = null;
      surroundRef.current = null;
      planeLayersRef.current = null;
    };
  }, [config, tilesPath, onMapReady, savedView]);

  useEffect(() => {
    // Coordinates are in map units at zoom 0, the same as the world's width.
    const width = config.imageWidth / 2 ** config.maxZoom;
    const height = config.imageHeight / 2 ** config.maxZoom;
    surroundRef.current?.setThreads(
      locations
        .filter(({ type }) => type === 'city')
        .map(({ coordinates: [x, y], zoomLevel }) => [x / width, y / height, threadStrength(zoomLevel)]),
    );
  }, [locations, config, tilesPath, onMapReady]);

  const requestedPlaneRef = useRef<PlaneId>('material');
  useEffect(() => {
    const surround = surroundRef.current;
    const layers = planeLayersRef.current;
    if (!surround || !layers || requestedPlaneRef.current === plane) return;
    requestedPlaneRef.current = plane;
    let failed = false;
    surround.flipTo(
      plane,
      async () => {
        setPlaneTitle((title) => (title?.failed ? title : { plane, arrived: false }));
        await layers.load(plane).catch(async () => {
          if (requestedPlaneRef.current !== plane) return;
          failed = true;
          setPlaneTitle({ plane, arrived: false, failed });
          onPlaneChange(shownPlaneRef.current);
          // The change above replaces this flip once the page has rendered.
          while (requestedPlaneRef.current === plane) await new Promise((resolve) => setTimeout(resolve, 16));
        });
      },
      async () => {
        shownPlaneRef.current = plane;
        const seen = layers.show(plane);
        const map = leafletMapRef.current;
        const landing = landingRef.current;
        landingRef.current = null;
        if (map && landing && plane === 'material') {
          const [x, y] = landing.coordinates;
          map.setView([-y, x], Math.min(Math.max(landing.zoomLevel, config.minZoom), config.maxZoom), { animate: false });
        }
        await seen;
        setShownPlane(plane);
        setPlaneTitle((title) => title && { ...title, arrived: true });
      },
    );
  }, [plane, onPlaneChange, config]);

  const showsPins = pinsVisible && plane === 'material' && shownPlane === 'material';

  // Keep a marker in the page only for pins near the view. Every pin at the closest zoom is
  // thousands of elements, and the browser repaints all of them on each frame of a drag.
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || !showsPins) return;

    const markers = new Map<string, L.Marker>();
    let level = NaN;
    let candidates: Location[] = [];
    let covered: L.LatLngBounds | null = null;

    const addMarker = (location: Location) => {
      const [x, y] = location.coordinates;
      // Match /pin's coordinate system: image-y stored as-is, placed at -y in CRS.Simple
      const marker = L.marker([-y, x], { icon: pinIcon(location.type) }).addTo(map);
      // Leaflet calls this each time the card opens. The open side panel already says everything
      // the card does, so the selected pin gets no card (see the tooltipopen handler).
      marker.bindTooltip(() => pinCardHtml(location), {
        direction: 'top',
        offset: [0, -PIN_SIZE / 2 - 2],
        className: 'pin-tooltip',
        opacity: 1,
      });
      marker.on('tooltipopen', () => {
        if (selectedIdRef.current === location.id) marker.closeTooltip();
      });
      marker.on('click', (e) => {
        // A mouse click leaves the pin focused, and the page ignores space (hide pins) while a
        // control has focus. Enter also arrives here as a click, and keeps its focus.
        if (e.originalEvent.type === 'click') marker.getElement()?.blur();
        onLocationSelect?.(location);
        setInviteReady(readyForInvite({ pin: location.id }));
      });
      const el = marker.getElement();
      el?.setAttribute('aria-label', `${location.name}, ${typeLabel(location.type)}`);
      el?.classList.toggle('pinned-marker-selected', selectedIdRef.current === location.id);
      markers.set(location.id, marker);
    };

    const showNearby = () => {
      covered = map.getBounds().pad(VIEW_MARGIN);
      const near = new Set<string>();
      for (const location of candidates) {
        const [x, y] = location.coordinates;
        if (!covered.contains([-y, x])) continue;
        near.add(location.id);
        if (!markers.has(location.id)) addMarker(location);
        markers.get(location.id)?.getElement()?.classList.toggle('pinned-marker-closer', level > location.zoomLevel);
      }
      markers.forEach((marker, id) => {
        if (near.has(id)) return;
        marker.remove();
        markers.delete(id);
      });
    };

    // Pins change as the zoom passes halfway between levels, where the tiles change too. Pins that
    // stay on screen keep their element, so they shrink or grow instead of blinking.
    const update = () => {
      const nextLevel = Math.round(map.getZoom());
      if (nextLevel !== level) {
        level = nextLevel;
        candidates = locations.filter((location) => showsAt(level - location.zoomLevel));
        showNearby();
      } else if (!covered?.contains(map.getBounds())) {
        showNearby();
      }
    };

    markersRef.current = markers;
    update();
    map.on('move zoomend resize', update);
    return () => {
      map.off('move zoomend resize', update);
      markers.forEach((marker) => marker.remove());
      markers.clear();
    };
  }, [locations, onLocationSelect, showsPins, config, tilesPath, onMapReady]);

  // Restyle only the pins whose selection changed.
  useEffect(() => {
    const previous = selectedIdRef.current;
    selectedIdRef.current = selectedLocationId;
    if (previous) markersRef.current.get(previous)?.getElement()?.classList.remove('pinned-marker-selected');
    if (!selectedLocationId) return;
    const marker = markersRef.current.get(selectedLocationId);
    marker?.getElement()?.classList.add('pinned-marker-selected');
    marker?.closeTooltip();
  }, [selectedLocationId]);

  // Fly to a target location when requested (e.g. from search)
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || !flyTo) return;
    if (shownPlaneRef.current !== 'material') {
      landingRef.current = flyTo;
      return;
    }
    const [x, y] = flyTo.coordinates;
    // Target the pin's own zoom level so it renders at full brightness (delta 0)
    const targetZoom = Math.min(Math.max(flyTo.zoomLevel, config.minZoom), config.maxZoom);
    map.flyTo([-y, x], targetZoom, { duration: 1.2 });
  }, [flyTo, config.minZoom, config.maxZoom]);

  return (
    <>
      <style jsx global>{`
        .pinned-marker {
          background: transparent !important;
          border: none !important;
        }

        @keyframes pin-appear {
          from { opacity: 0; }
        }

        .pinned-marker {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pinned-marker .pinned-marker-container {
          width: 28px;
          height: 28px;
          animation: pin-appear 160ms ease-out;
        }

        .pinned-marker-closer .pinned-marker-container {
          width: 24px;
          height: 24px;
        }

        .pinned-marker-closer .pinned-marker-bg {
          opacity: 0.8;
        }

        .pinned-marker-closer .pinned-marker-icon {
          opacity: 0.85;
        }

        .pinned-marker-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: opacity 120ms ease, width 120ms ease, height 120ms ease, transform 120ms ease;
        }

        /* Badge: a warm ink-brown disc with a thin ring in the category colour, inset 3px inside
           the 28px hit area so the clickable size is unchanged. Hover and selected brighten it. */
        .pinned-marker-container:hover {
          transform: scale(1.18);
          z-index: 2;
        }

        .pinned-marker-selected .pinned-marker-container {
          transform: scale(1.25);
        }

        .pinned-marker-bg {
          position: absolute;
          inset: 3px;
          border-radius: 50%;
          background: rgba(34, 27, 17, 0.82);
          border: 1px solid color-mix(in srgb, var(--marker-color) 70%, #221b11);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
          z-index: 0;
          transition: opacity 120ms ease, background-color 120ms ease, border-color 120ms ease, box-shadow 120ms ease;
        }

        .pinned-marker-container:hover .pinned-marker-bg,
        .pinned-marker:focus-visible .pinned-marker-bg {
          background: #f6f0e1;
          border-color: var(--marker-color);
          border-width: 1.5px;
          box-shadow: 0 0 0 2px rgba(201, 162, 39, 0.5), 0 2px 8px rgba(0, 0, 0, 0.5);
        }

        .pinned-marker-selected .pinned-marker-bg,
        .pinned-marker-selected:hover .pinned-marker-bg {
          background: #f6f0e1;
          border-color: #c9a227;
          border-width: 2px;
          box-shadow: 0 0 0 3px rgba(201, 162, 39, 0.7), 0 0 14px 3px rgba(201, 162, 39, 0.45);
        }

        .pinned-marker-icon {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
          /* Sized from the marker, not in pixels: 52% leaves an even gap between the glyph and the ring at every tier. */
          width: 52%;
          height: 52%;
          color: color-mix(in srgb, var(--marker-color) 55%, #f6f0e1);
          transition: opacity 120ms ease, color 120ms ease;
        }

        .pinned-marker-container:hover .pinned-marker-icon,
        .pinned-marker-selected .pinned-marker-icon {
          color: color-mix(in srgb, var(--marker-color) 62%, #1d170c);
        }

        .pinned-marker-icon svg {
          width: 100%;
          height: 100%;
        }

        /* Hover-peek card */
        .pin-tooltip.leaflet-tooltip {
          background: #221c12;
          color: #e8e0d0;
          border: 1px solid #4d4436;
          border-radius: 8px;
          padding: 12px 15px;
          width: max-content;
          max-width: 360px;
          white-space: normal;
          box-shadow: 0 6px 22px rgba(0, 0, 0, 0.5);
          font-family: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
        }
        .pin-tooltip.leaflet-tooltip-top::before,
        .pin-tooltip.leaflet-tooltip-bottom::before {
          translate: calc(var(--slide, 0px) * -1);
        }
        .pin-tooltip.leaflet-tooltip-left::before,
        .pin-tooltip.leaflet-tooltip-right::before {
          translate: 0 calc(var(--slide, 0px) * -1);
        }
        .pin-tooltip.leaflet-tooltip-top::before {
          border-top-color: #4d4436;
        }
        .pin-tooltip.leaflet-tooltip-bottom::before {
          border-bottom-color: #4d4436;
        }
        .pin-tooltip.leaflet-tooltip-left::before {
          border-left-color: #4d4436;
        }
        .pin-tooltip.leaflet-tooltip-right::before {
          border-right-color: #4d4436;
        }
        .pin-tip-head {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .pin-tip-icon {
          color: var(--marker-color);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .pin-tip-icon svg {
          width: 22px;
          height: 22px;
        }
        .pin-tip-name {
          display: block;
          font-family: var(--font-display), ui-serif, Georgia, serif;
          font-weight: 600;
          font-size: 17px;
          line-height: 1.2;
          color: #e8e0d0;
        }
        .pin-tip-type {
          display: block;
          margin-top: 1px;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #a69a86;
        }
        .pin-tip-blurb {
          margin: 9px 0 8px;
          font-family: var(--font-serif), Georgia, serif;
          font-size: 14.5px;
          line-height: 1.5;
          color: #cfc6b4;
        }
        .pin-tip-hint {
          display: inline-flex;
          align-items: center;
          font-size: 12px;
          color: #c9a227;
        }

        .leaflet-container {
          /* Deep warm ink with a vignette and very faint light grain (alpha capped at 0.06, static,
             drawn in the container background so it sits behind the tiles and never covers the map). */
          background-color: #14100b;
          background-image:
            radial-gradient(ellipse at center, rgba(46, 36, 22, 0.55) 0%, rgba(20, 16, 11, 0) 60%, rgba(0, 0, 0, 0.45) 100%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 0.92 0 0 0 0 0.78 0 0 0 9 -4'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.06'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
          background-size: 100% 100%, 200px 200px;
          font-family: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
        }

        /* The planes drawn from the map of Alaria */
        .leaflet-container[data-plane='celestia'] .leaflet-plane-pane {
          filter: saturate(0.42) brightness(1.18) contrast(0.8);
        }
        .leaflet-container[data-plane='ethereal'] .leaflet-tile-pane {
          filter: saturate(0.3) brightness(0.46) contrast(1.05);
        }
        .leaflet-container[data-plane='nethereal'] .leaflet-tile-pane {
          filter: saturate(0.22) brightness(0.42) contrast(1.1);
        }

        .plane-title {
          color: #f4ecda;
          text-shadow: 0 1px 18px rgba(12, 9, 6, 0.6);
          animation: plane-title-in 500ms 250ms ease-out backwards;
        }
        .plane-title-pale {
          color: #2b2a35;
          text-shadow: 0 0 22px rgba(255, 255, 255, 0.75);
        }
        .plane-title-arrived {
          opacity: 0;
          animation: plane-title-out 900ms 900ms ease-in backwards;
        }
        @keyframes plane-title-in {
          from { opacity: 0; }
        }
        @keyframes plane-title-out {
          from { opacity: 1; }
        }

        /* Tile rendering optimizations */
        /* Leaflet adds overlapping tile edges together, which draws bright lines over the tiles below. */
        .leaflet-container .backdrop-tiles img.leaflet-tile {
          mix-blend-mode: normal;
        }
        .leaflet-tile {
          backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
          will-change: transform;
          outline: 1px solid transparent;
        }

        .leaflet-tile-pane {
          will-change: transform;
        }

        /* Dark-themed zoom controls */
        .leaflet-control-zoom {
          border: none !important;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4) !important;
          border-radius: 8px !important;
          overflow: hidden;
        }

        .leaflet-control-zoom a {
          background: #2c2416 !important;
          color: #e8e0d0 !important;
          border: 1px solid #4d4436 !important;
          width: 32px !important;
          height: 32px !important;
          line-height: 30px !important;
          font-weight: 500 !important;
        }

        .leaflet-control-zoom a:hover {
          background: #3d3426 !important;
          color: #c9a227 !important;
        }

        .leaflet-control-zoom a.leaflet-disabled,
        .leaflet-control-zoom a.leaflet-disabled:hover {
          background: #2c2416 !important;
          color: #6b6152 !important;
          cursor: default;
        }

        .leaflet-control-zoom a:focus-visible {
          outline: 2px solid #c9a227;
          outline-offset: -2px;
        }

        .pinned-marker:focus-visible {
          outline: none;
        }

        .map-fit-control {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          margin-top: 8px;
          cursor: pointer;
          background: #2c2416;
          color: #e8e0d0;
          border: 1px solid #4d4436;
          border-radius: 8px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
        }
        .map-fit-control:hover {
          background: #3d3426;
          color: #c9a227;
        }
        .map-fit-control:focus-visible {
          outline: 2px solid #c9a227;
          outline-offset: 1px;
        }

        .leaflet-control-zoom a:first-child {
          border-radius: 8px 8px 0 0 !important;
        }

        .leaflet-control-zoom a:last-child {
          border-radius: 0 0 8px 8px !important;
          border-top: none !important;
        }
      `}</style>
      <div className="relative h-full w-full">
        <div ref={mapRef} className="h-full w-full" />
        <PlaneTitle title={planeTitle} />
        <div className="absolute left-4 bottom-4 pointer-fine:bottom-14 z-[900] flex items-end gap-2">
          <PlanePicker
            plane={plane}
            open={openPanel === 'planes'}
            setOpen={(open) => setOpenPanel(open ? 'planes' : null)}
            onChoose={onPlaneChange}
            onConsider={(id) => planeLayersRef.current?.load(id).catch(() => {})}
          />
          {plane === 'material' ? (
            <MapLegend open={openPanel === 'key'} setOpen={(open) => setOpenPanel(open ? 'key' : null)} />
          ) : (
            <PlaneEntryLink plane={plane} />
          )}
        </div>
        {inviteReady && !inviteBlocked && !selectedLocationId && !openPanel && plane === 'material' && <DiscordInvite />}
      </div>
    </>
  );
}
