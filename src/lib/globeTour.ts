// The globe's self-playing tour: it turns to each mine, closes in on it through satellite views of the
// land around it until the mine's own ground fills the middle, tips that into a 3D block, then pulls
// out and moves on. The whole tour is a pure function of time, so it can be paused and resumed
// anywhere, and the interactive globe can take over from whatever view the tour has reached.

const rad = Math.PI / 180;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => ((x = clamp01(x)), x * x * (3 - 2 * x));
const smoother = (x: number) => ((x = clamp01(x)), x * x * x * (x * (x * 6 - 15) + 10));
// The block fades in over its own ground once the view is near enough for the two to be the same size.
export const blockShows = (depth: number) => smooth((depth - 0.3) / 0.4);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Place = { longitude: number; latitude: number };
export type TourState = {
  view: { longitude: number; latitude: number; zoom: number };
  globe: number; // how visible the globe is, 0 to 1
  target: number; // the mine the globe is heading for
  ground: number; // the mine whose satellite views lie under the dots
  mine: { index: number; alpha: number; scale: number; phi: number; theta: number; distance: number };
  arrived: boolean; // the mine is on screen
};

// `deepest` is, for each mine, the zoom at which its ground is drawn as large as its block: the block takes over there.
export function makeTour(sites: readonly Place[], deepest: readonly number[], show = 4.6) {
  const n = sites.length;
  // A hop is the trip from the previous mine to this one: out, across, back in.
  const hops = sites.map((to, i) => {
    const from = sites[(i + n - 1) % n];
    // Always travel west, so the globe keeps turning the same way and the long leg crosses land.
    const dLon = -((((from.longitude - to.longitude) % 360) + 360) % 360) || -360;
    const dLat = to.latitude - from.latitude;
    const middle = (to.latitude + from.latitude) / 2;
    const distance = Math.hypot(dLon * Math.cos(middle * rad), dLat);
    // Southern legs bow towards the equator on the way, which keeps the continents in view.
    return {
      from,
      to,
      dLon,
      dLat,
      out: deepest[(i + n - 1) % n],
      in: deepest[i],
      bow: Math.max(0, 18 - middle) * 0.8,
      duration: 5.2 + Math.min(2.4, distance / 140),
    };
  });
  const duration = hops.reduce((sum, hop) => sum + hop.duration + show, 0);
  const offset = hops[0].duration * 0.32; // start with the whole globe in view

  // The mine arrives as a flat, north-up tile, tips into three dimensions and then turns slowly.
  function camera(since: number) {
    const turning = since <= 0 ? 0 : since - 0.7 * (1 - Math.exp(-since / 0.7));
    const tipped = smoother(since / 1.5);
    return { phi: lerp(2, 55, tipped), theta: 28 * turning, distance: lerp(5.1, 4.25, tipped) };
  }

  return function state(seconds: number): TourState {
    let local = (((seconds + offset) % duration) + duration) % duration;
    let i = 0;
    while (local >= hops[i].duration + show) {
      local -= hops[i].duration + show;
      i++;
    }
    const hop = hops[i];
    if (local >= hop.duration) {
      const since = local - hop.duration;
      return {
        view: { longitude: hop.to.longitude, latitude: hop.to.latitude, zoom: hop.in },
        globe: 1 - smooth(since / 0.9), // the land around the mine fades as the block tips up
        target: i,
        ground: i,
        mine: { index: i, alpha: 1, scale: 1, ...camera(since) },
        arrived: true,
      };
    }
    // Out of the last mine, across while the whole globe is in view, then down to the next. The turn is over
    // before the view is close enough for the satellite views to show.
    const u = local / hop.duration;
    const away = u < 0.4;
    const travel = smoother((u - 0.1) / 0.5);
    const zoom = away ? Math.exp(Math.log(hop.out) * (1 - smooth(u / 0.32))) : Math.exp(Math.log(hop.in) * smooth((u - 0.44) / 0.56));
    const depth = zoom / (away ? hop.out : hop.in); // 1 where the ground is as large as the block
    return {
      view: {
        longitude: hop.from.longitude + hop.dLon * travel,
        latitude: hop.from.latitude + hop.dLat * travel + hop.bow * Math.sin(Math.PI * travel),
        zoom,
      },
      globe: smooth(u / 0.06),
      target: i,
      ground: away ? (i + n - 1) % n : i,
      mine: away
        ? { index: (i + n - 1) % n, alpha: 1 - smooth(u / 0.09), scale: depth, ...camera(show + local) }
        : { index: i, alpha: blockShows(depth), scale: depth, ...camera(0) },
      arrived: false,
    };
  };
}
