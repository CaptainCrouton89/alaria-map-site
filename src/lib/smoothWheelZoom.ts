import L from 'leaflet';

// Scroll distance, in pixels, that zooms by one level. A trackpad pinch arrives as ctrl+wheel
// with much smaller steps.
const SCROLL_PX_PER_LEVEL = 200;
const PINCH_PX_PER_LEVEL = 60;
// Time constant of the glide toward the target zoom.
const GLIDE_MS = 70;

// The per-frame view updates Leaflet's own pinch and fly animations use. They are not in its public types.
interface MapInternals {
  _moveStart(zoomChanged: boolean, noMoveStart: boolean): void;
  _move(center: L.LatLng, zoom: number, data: { pinch: boolean }): void;
  _moveEnd(zoomChanged: boolean): void;
  _limitCenter(center: L.LatLng, zoom: number, bounds?: L.LatLngBoundsExpression): L.LatLng;
}

/**
 * Continuous wheel and trackpad zoom around the pointer. Leaflet's own wheel zoom moves in
 * separate steps of at least zoomSnap, or restarts its animation on each batch of events.
 * Create the map with `scrollWheelZoom: false` and `zoomSnap: 0`. Returns a cleanup function.
 */
export function enableSmoothWheelZoom(map: L.Map): () => void {
  const internals = map as unknown as MapInternals;
  const container = map.getContainer();
  let frame = 0;
  let starting = false;
  let last = 0;
  let target = 0;
  let pointer = L.point(0, 0);
  let anchor = L.latLng(0, 0);

  const step = (now: number) => {
    const elapsed = Math.min(Math.max(now - last, 0), 50);
    last = now;
    let zoom = map.getZoom();
    zoom += (target - zoom) * (1 - Math.exp(-elapsed / GLIDE_MS));
    const done = Math.abs(target - zoom) < 0.002;
    if (done) zoom = target;

    // Keep the place under the pointer still.
    const fromCenter = pointer.subtract(map.getSize().divideBy(2));
    const center = map.unproject(map.project(anchor, zoom).subtract(fromCenter), zoom);
    internals._move(internals._limitCenter(center, zoom, map.options.maxBounds), zoom, { pinch: true });

    if (done) {
      frame = 0;
      internals._moveEnd(true);
    } else {
      frame = requestAnimationFrame(step);
    }
  };

  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? 60 : 1;
    const levels = (-e.deltaY * unit) / (e.ctrlKey ? PINCH_PX_PER_LEVEL : SCROLL_PX_PER_LEVEL);
    const from = frame ? target : map.getZoom();
    const next = Math.min(Math.max(from + levels, map.getMinZoom()), map.getMaxZoom());
    if (!frame && next === from) return;

    target = next;
    if (!frame) {
      map.stop();
      starting = true;
      internals._moveStart(true, false);
      starting = false;
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    pointer = map.mouseEventToContainerPoint(e);
    anchor = map.containerPointToLatLng(pointer);
  };

  // A drag, a zoom button or a flight to a place takes over from the glide.
  const onOtherMove = () => {
    if (!frame || starting) return;
    cancelAnimationFrame(frame);
    frame = 0;
    map.fire('zoomend');
  };

  container.addEventListener('wheel', onWheel, { passive: false });
  map.on('zoomstart movestart', onOtherMove);
  return () => {
    cancelAnimationFrame(frame);
    container.removeEventListener('wheel', onWheel);
    map.off('zoomstart movestart', onOtherMove);
  };
}
