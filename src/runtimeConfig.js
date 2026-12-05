/**
 * Browser keys supplied at page load by `/gev-runtime-config.js`
 * (server/standalone/runtime-config.js), falling back to the value compiled
 * in at build time. A missing script, or a blank field, keeps the build-time
 * value.
 *
 * @param {'googleApiKey'|'cesiumToken'|'mapillaryToken'} field
 * @param {string|undefined} buildValue
 * @returns {string|undefined}
 */
export function runtimeKey(field, buildValue) {
  const value = globalThis.__GEV_RUNTIME_CONFIG__?.[field];
  return typeof value === 'string' && value.trim() ? value : buildValue;
}

/**
 * The start view from GEV_HOME_VIEW (`lat,lon[,height_m]`), or null when it is
 * unset or unusable, which keeps the whole-planet start. A malformed or
 * out-of-range value is ignored rather than flying somewhere nonsensical.
 *
 * @param {unknown} [value]
 * @returns {{lat: number, lon: number, height: number, heading: number, pitch: number}|null}
 */
export function runtimeHomeView(
  value = globalThis.__GEV_RUNTIME_CONFIG__?.homeView,
) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const parts = value.split(',').map((part) => part.trim());
  if (parts.length < 2 || parts.length > 3 || parts.some((p) => p === ''))
    return null;
  const [lat, lon, height = 600] = parts.map(Number);
  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    !Number.isFinite(height) ||
    Math.abs(lat) > 90 ||
    Math.abs(lon) > 180 ||
    height <= 0 ||
    height > 20_000_000
  )
    return null;
  return Object.freeze({ lat, lon, height, heading: 15, pitch: -30 });
}
